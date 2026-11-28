<?php
/**
 * WIT Solapur Alumni Portal Backend in PHP
 * This file replaces backend/app.py and provides identical API endpoints
 * and behavior using a JSON file database (alumni_db.json).
 */

// Enable CORS for all routes (equivalent to Flask-CORS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, X-Admin-Passcode, X-TNP-Passcode, Authorization");

// Handle preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Configuration
define('UPLOAD_DIR', __DIR__ . '/alumni_images');
define('DB_FILE', __DIR__ . '/alumni_db.json');
define('OTP_STORE_FILE', __DIR__ . '/otp_store.json');
define('ADMIN_PASSCODE', getenv('ADMIN_PASSCODE') ?: 'admin123');
define('TNP_PASSCODE',   getenv('TNP_PASSCODE')   ?: 'tnp@wit');
define('ALLOWED_EXTENSIONS', ['png', 'jpg', 'jpeg', 'gif', 'webp']);
define('OTP_EXPIRY_SECONDS', 600); // 10 minutes



// Ensure upload directory exists
if (!is_dir(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0755, true);
}

// Ensure database file exists
if (!file_exists(DB_FILE)) {
    file_put_contents(DB_FILE, json_encode([], JSON_PRETTY_PRINT));
}

// Parse request path
$request_uri = $_SERVER['REQUEST_URI'];
$path = parse_url($request_uri, PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

// Helper: Respond with JSON and exit
function json_response($data, $status_code = 200) {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    header('Cache-Control: post-check=0, pre-check=0', false);
    header('Pragma: no-cache');
    http_response_code($status_code);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

// Helper: Check admin passcode
function verify_admin() {
    $passcode = isset($_SERVER['HTTP_X_ADMIN_PASSCODE']) ? $_SERVER['HTTP_X_ADMIN_PASSCODE'] : null;
    if (!$passcode || $passcode !== ADMIN_PASSCODE) {
        json_response(['success' => false, 'message' => 'Unauthorized admin passcode.'], 401);
    }
}

// Helper: Generate UUID v4
function generate_uuid() {
    return sprintf('%04x%04x-%04x-%04x-%04x-%04x%04x%04x',
        mt_rand(0, 0xffff), mt_rand(0, 0xffff),
        mt_rand(0, 0xffff),
        mt_rand(0, 0x0fff) | 0x4000,
        mt_rand(0, 0x3fff) | 0x8000,
        mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff)
    );
}

// Helper: Read database with shared lock
function db_get_all() {
    $db_handle = @fopen(DB_FILE, 'r');
    if (!$db_handle) {
        return [];
    }
    flock($db_handle, LOCK_SH);
    $size = filesize(DB_FILE);
    $content = $size > 0 ? fread($db_handle, $size) : '';
    flock($db_handle, LOCK_UN);
    fclose($db_handle);
    return json_decode($content, true) ?: [];
}

// Helper: Deduplicate alumni records by email (case-insensitive, trimmed)
function deduplicate_records_by_email($records) {
    $seen = [];
    $unique = [];
    foreach ($records as $r) {
        $email = isset($r['email']) ? strtolower(trim($r['email'])) : '';
        if ($email === '') {
            $unique[] = $r;
            continue;
        }
        if (!isset($seen[$email])) {
            $seen[$email] = true;
            $unique[] = $r;
        }
    }
    return $unique;
}

// --- Route Dispatcher ---

// 1. Fallback Static Image Serving (similar to serve_image in Flask)
if (preg_match('#/alumni_images/([^/]+)$#', $path, $matches)) {
    $filename = $matches[1];
    $filepath = UPLOAD_DIR . '/' . $filename;
    if (file_exists($filepath)) {
        $ext = strtolower(pathinfo($filepath, PATHINFO_EXTENSION));
        $content_types = [
            'png' => 'image/png',
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'gif' => 'image/gif',
            'webp' => 'image/webp'
        ];
        $content_type = isset($content_types[$ext]) ? $content_types[$ext] : 'application/octet-stream';
        header("Content-Type: $content_type");
        readfile($filepath);
        exit;
    } else {
        json_response(['success' => false, 'message' => 'Image not found.'], 404);
    }
}

// 2. Public: Register Alumni (POST /api/alumni/register)
if ($method === 'POST' && preg_match('#/api/alumni/register$#', $path)) {
    // Retrieve form data
    $name = isset($_POST['name']) ? trim($_POST['name']) : '';
    $email = isset($_POST['email']) ? trim($_POST['email']) : '';
    $mobile_number = isset($_POST['mobile_number']) ? trim($_POST['mobile_number']) : '';
    $department = isset($_POST['department']) ? trim($_POST['department']) : '';
    $graduation_year = isset($_POST['graduation_year']) ? trim($_POST['graduation_year']) : '';
    $designation = isset($_POST['designation']) ? trim($_POST['designation']) : '';
    $company = isset($_POST['company']) ? trim($_POST['company']) : '';
    $image_file = isset($_FILES['image']) ? $_FILES['image'] : null;

    // Basic Validation
    if (empty($name) || empty($email) || empty($mobile_number) || empty($department) || empty($graduation_year) || empty($designation) || empty($company) || !$image_file || $image_file['error'] !== UPLOAD_ERR_OK) {
        json_response(['success' => false, 'message' => 'All fields (including mobile number and image) are required.'], 400);
    }

    $filename = $image_file['name'];
    $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    if (!in_array($ext, ALLOWED_EXTENSIONS)) {
        json_response(['success' => false, 'message' => 'Invalid image format. Allowed formats: PNG, JPG, JPEG, GIF, WEBP.'], 400);
    }

    // Save image locally with unique filename
    $uuid = generate_uuid();
    $uuid_hex = str_replace('-', '', $uuid);
    $unique_filename = $uuid_hex . '.' . $ext;
    $image_path = UPLOAD_DIR . '/' . $unique_filename;

    if (!move_uploaded_file($image_file['tmp_name'], $image_path)) {
        json_response(['success' => false, 'message' => 'Failed to save uploaded image.'], 500);
    }

    // Construct server image URL dynamically
    $protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' || $_SERVER['SERVER_PORT'] == 443) ? "https://" : "http://";
    $host = $_SERVER['HTTP_HOST'];
    $api_pos = strpos($path, '/api/');
    if ($api_pos !== false) {
        $base_path = substr($path, 0, $api_pos);
    } else {
        $base_path = dirname($path);
    }
    $base_path = str_replace('/index.php', '', $base_path);
    $base_path = rtrim($base_path, '/');
    $image_url = $protocol . $host . $base_path . '/alumni_images/' . $unique_filename;

    // Prepare alumni object
    $alumni_data = [
        'id' => $uuid,
        'name' => $name,
        'email' => $email,
        'mobile_number' => $mobile_number,
        'department' => $department,
        'graduation_year' => $graduation_year,
        'designation' => $designation,
        'company' => $company,
        'status' => 'Pending',
        'created_at' => date("Y-m-d H:i:s"),
        'image_url' => $image_url,
    ];

    // Save to JSON database under exclusive lock
    $db_handle = fopen(DB_FILE, 'c+');
    if ($db_handle) {
        flock($db_handle, LOCK_EX);
        $size = filesize(DB_FILE);
        $records = [];
        if ($size > 0) {
            $content = fread($db_handle, $size);
            $records = json_decode($content, true) ?: [];
        }

        // Check for duplicate email (case-insensitive)
        $email_lower = strtolower(trim($email));
        foreach ($records as $existing) {
            if (strtolower(trim(isset($existing['email']) ? $existing['email'] : '')) === $email_lower) {
                flock($db_handle, LOCK_UN);
                fclose($db_handle);
                // Cleanup uploaded image since we won't save
                if (file_exists($image_path)) {
                    unlink($image_path);
                }
                json_response(['success' => false, 'message' => 'This email address is already registered. Each email can only be registered once.'], 409);
            }
        }

        $records[] = $alumni_data;
        ftruncate($db_handle, 0);
        rewind($db_handle);
        fwrite($db_handle, json_encode($records, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
        fflush($db_handle);
        flock($db_handle, LOCK_UN);
        fclose($db_handle);

        json_response([
            'success' => true,
            'message' => 'Registration submitted successfully! It will appear in the directory once verified by the administrator.'
        ], 201);
    } else {
        // Cleanup uploaded image on failure
        if (file_exists($image_path)) {
            unlink($image_path);
        }
        json_response(['success' => false, 'message' => 'Failed to save registration data to database.'], 500);
    }
}

// 3. Public: Fetch Approved Alumni (GET /api/alumni/approved)
if ($method === 'GET' && preg_match('#/api/alumni/approved$#', $path)) {
    $all_alumni = db_get_all();
    $approved = [];
    foreach ($all_alumni as $a) {
        if (isset($a['status']) && $a['status'] === 'Approved') {
            $approved[] = $a;
        }
    }
    // Sort by created_at descending (newest first)
    usort($approved, function($a, $b) {
        $da = isset($a['created_at']) ? $a['created_at'] : '';
        $db = isset($b['created_at']) ? $b['created_at'] : '';
        return strcmp($db, $da);
    });
    // Deduplicate by email — keep the most recent record (already sorted newest-first)
    $approved = deduplicate_records_by_email($approved);
    json_response($approved);
}

// 4. Admin: Fetch All Alumni (Pending & Approved) (GET /api/admin/alumni)
if ($method === 'GET' && preg_match('#/api/admin/alumni$#', $path)) {
    verify_admin();
    $all_alumni = db_get_all();
    // Sort by created_at descending
    usort($all_alumni, function($a, $b) {
        $da = isset($a['created_at']) ? $a['created_at'] : '';
        $db = isset($b['created_at']) ? $b['created_at'] : '';
        return strcmp($db, $da);
    });
    // Deduplicate by email — keep the most recent record per email
    $all_alumni = deduplicate_records_by_email($all_alumni);
    json_response($all_alumni);
}

// 5. Admin: Verify Passcode (POST /api/admin/verify-passcode)
if ($method === 'POST' && preg_match('#/api/admin/verify-passcode$#', $path)) {
    $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;
    $passcode = isset($input['passcode']) ? $input['passcode'] : null;
    if ($passcode === ADMIN_PASSCODE) {
        json_response(['success' => true, 'message' => 'Passcode verification successful!']);
    } else {
        json_response(['success' => false, 'message' => 'Invalid passcode.'], 401);
    }
}

// 5b. T&P: Verify Passcode (POST /api/tnp/verify-passcode)
if ($method === 'POST' && preg_match('#/api/tnp/verify-passcode$#', $path)) {
    $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;
    $passcode = isset($input['passcode']) ? $input['passcode'] : null;
    if ($passcode === TNP_PASSCODE) {
        json_response(['success' => true, 'message' => 'T&P passcode verified!']);
    } else {
        json_response(['success' => false, 'message' => 'Invalid T&P passcode.'], 401);
    }
}

// 6. Admin: Approve Alumni (POST /api/admin/alumni/([^/]+)/approve)
if ($method === 'POST' && preg_match('#/api/admin/alumni/([^/]+)/approve$#', $path, $matches)) {
    verify_admin();
    $record_id = $matches[1];

    $db_handle = fopen(DB_FILE, 'c+');
    if ($db_handle) {
        flock($db_handle, LOCK_EX);
        $size = filesize(DB_FILE);
        $records = [];
        if ($size > 0) {
            $content = fread($db_handle, $size);
            $records = json_decode($content, true) ?: [];
        }
        
        $updated = false;
        foreach ($records as &$r) {
            if (strval($r['id']) === strval($record_id)) {
                $r['status'] = 'Approved';
                $updated = true;
                break;
            }
        }

        if ($updated) {
            ftruncate($db_handle, 0);
            rewind($db_handle);
            fwrite($db_handle, json_encode($records, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
            fflush($db_handle);
            flock($db_handle, LOCK_UN);
            fclose($db_handle);
            json_response(['success' => true, 'message' => 'Alumni registration approved successfully!']);
        } else {
            flock($db_handle, LOCK_UN);
            fclose($db_handle);
            json_response(['success' => false, 'message' => 'Failed to approve alumni registration or alumnus not found.'], 404);
        }
    } else {
        json_response(['success' => false, 'message' => 'Database access error.'], 500);
    }
}

// 7. Admin: Delete/Reject Alumni (DELETE /api/admin/alumni/([^/]+))
if ($method === 'DELETE' && preg_match('#/api/admin/alumni/([^/]+)$#', $path, $matches)) {
    verify_admin();
    $record_id = $matches[1];

    $db_handle = fopen(DB_FILE, 'c+');
    if ($db_handle) {
        flock($db_handle, LOCK_EX);
        $size = filesize(DB_FILE);
        $records = [];
        if ($size > 0) {
            $content = fread($db_handle, $size);
            $records = json_decode($content, true) ?: [];
        }

        $image_to_delete = null;
        $new_records = [];
        $found = false;
        foreach ($records as $r) {
            if (strval($r['id']) === strval($record_id)) {
                $found = true;
                $url = isset($r['image_url']) ? $r['image_url'] : '';
                if (!empty($url)) {
                    $url_parts = explode('/', $url);
                    $image_to_delete = end($url_parts);
                }
            } else {
                $new_records[] = $r;
            }
        }

        if ($found) {
            ftruncate($db_handle, 0);
            rewind($db_handle);
            fwrite($db_handle, json_encode($new_records, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
            fflush($db_handle);
            flock($db_handle, LOCK_UN);
            fclose($db_handle);

            // Delete local image file
            if (!empty($image_to_delete)) {
                $image_path = UPLOAD_DIR . '/' . $image_to_delete;
                if (file_exists($image_path)) {
                    @unlink($image_path);
                }
            }
            json_response(['success' => true, 'message' => 'Alumni record deleted successfully!']);
        } else {
            flock($db_handle, LOCK_UN);
            fclose($db_handle);
            json_response(['success' => false, 'message' => 'Failed to delete alumni record or alumnus not found.'], 404);
        }
    } else {
        json_response(['success' => false, 'message' => 'Database access error.'], 500);
    }
}

// 8. Admin & T&P: Export Approved Alumni as Excel (GET /api/admin/alumni/export or /api/tnp/alumni/export)
if ($method === 'GET' && preg_match('#/api/(admin|tnp)/alumni/export$#', $path)) {
    // Authenticate passcode from query parameters or header
    $passcode = isset($_GET['passcode']) ? $_GET['passcode'] : (isset($_SERVER['HTTP_X_ADMIN_PASSCODE']) ? $_SERVER['HTTP_X_ADMIN_PASSCODE'] : (isset($_SERVER['HTTP_X_TNP_PASSCODE']) ? $_SERVER['HTTP_X_TNP_PASSCODE'] : null));
    $is_admin = ($passcode && $passcode === ADMIN_PASSCODE);
    $is_tnp   = ($passcode && $passcode === TNP_PASSCODE);

    if (!$is_admin && !$is_tnp) {
        json_response(['success' => false, 'message' => 'Unauthorized passcode.'], 401);
    }

    $filter_dept = (isset($_GET['dept']) && $_GET['dept'] !== 'All') ? trim($_GET['dept']) : null;
    $filter_year = (isset($_GET['year']) && $_GET['year'] !== 'All') ? trim($_GET['year']) : null;

    $all_alumni = db_get_all();
    $approved = [];
    foreach ($all_alumni as $a) {
        if (isset($a['status']) && $a['status'] === 'Approved') {
            if ($filter_dept && isset($a['department']) && $a['department'] !== $filter_dept) {
                continue;
            }
            if ($filter_year && isset($a['graduation_year']) && strval($a['graduation_year']) !== strval($filter_year)) {
                continue;
            }
            $approved[] = $a;
        }
    }

    // Sort year-wise ascending, and branch-wise (department) ascending
    usort($approved, function($a, $b) {
        $ya = trim(isset($a['graduation_year']) ? $a['graduation_year'] : '');
        $yb = trim(isset($b['graduation_year']) ? $b['graduation_year'] : '');
        if ($ya !== $yb) {
            return strcmp($ya, $yb);
        }
        $da = strtolower(trim(isset($a['department']) ? $a['department'] : ''));

        $db = strtolower(trim(isset($b['department']) ? $b['department'] : ''));
        return strcmp($da, $db);
    });
    // Deduplicate by email — keep first (earliest year-then-dept sorted) record per email
    $approved = deduplicate_records_by_email($approved);

    $headers = ["Name", "Email", "Mobile Number", "Department", "Graduation Year", "Designation", "Company", "Registration Date"];
    $rows = [];
    foreach ($approved as $alumnus) {

        $rows[] = [
            isset($alumnus['name']) ? $alumnus['name'] : '',
            isset($alumnus['email']) ? $alumnus['email'] : '',
            isset($alumnus['mobile_number']) ? $alumnus['mobile_number'] : '',
            isset($alumnus['department']) ? $alumnus['department'] : '',
            isset($alumnus['graduation_year']) ? $alumnus['graduation_year'] : '',
            isset($alumnus['designation']) ? $alumnus['designation'] : '',
            isset($alumnus['company']) ? $alumnus['company'] : '',
            isset($alumnus['created_at']) ? $alumnus['created_at'] : ''
        ];
    }

    // Fallback: If ZipArchive class is missing, output a styled HTML table served as an Excel file (.xls)
    if (!class_exists('ZipArchive')) {
        $current_date = date("d-m-Y");
        $filename = "WIT Alumni report ($current_date).xls";

        header('Content-Type: application/vnd.ms-excel; charset=utf-8');
        header('Content-Disposition: attachment; filename="' . $filename . '"');
        header('Cache-Control: max-age=0');

        echo '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';
        echo '<head>';
        echo '<meta http-equiv="Content-type" content="text/html;charset=utf-8" />';
        echo '<style>';
        echo '  table { border-collapse: collapse; }';
        echo '  th { background-color: #1E293B; color: #FFFFFF; font-family: Arial, sans-serif; font-size: 11pt; font-weight: bold; text-align: center; vertical-align: middle; height: 30px; border: 0.5pt solid #CCCCCC; padding: 5px; }';
        echo '  td { font-family: Calibri, sans-serif; font-size: 11pt; border: 0.5pt solid #CCCCCC; padding: 5px; }';
        echo '</style>';
        echo '</head>';
        echo '<body>';
        echo '<table>';
        
        // Header
        echo '<tr>';
        foreach ($headers as $header) {
            echo '<th>' . htmlspecialchars($header, ENT_QUOTES, 'UTF-8') . '</th>';
        }
        echo '</tr>';

        // Data Rows
        foreach ($rows as $row) {
            echo '<tr>';
            foreach ($row as $val) {
                echo '<td>' . htmlspecialchars($val, ENT_QUOTES, 'UTF-8') . '</td>';
            }
            echo '</tr>';
        }

        echo '</table>';
        echo '</body>';
        echo '</html>';
        exit;
    }

    // Calculate column widths
    $widths = [];
    foreach ($headers as $col_idx => $header) {
        $max_len = strlen($header);
        foreach ($rows as $row) {
            $val_len = strlen(strval($row[$col_idx]));
            if ($val_len > $max_len) {
                $max_len = $val_len;
            }
        }
        $widths[$col_idx] = max($max_len + 4, 12);
    }

    // Escape helper for XML
    $xml_escape = function($str) {
        return htmlspecialchars($str, ENT_QUOTES | ENT_XML1, 'UTF-8');
    };

    // Build worksheet XML
    $sheet_xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' . "\n";
    $sheet_xml .= '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' . "\n";
    $sheet_xml .= '  <cols>' . "\n";
    foreach ($widths as $col_idx => $w) {
        $col_num = $col_idx + 1;
        $sheet_xml .= '    <col min="' . $col_num . '" max="' . $col_num . '" width="' . $w . '" customWidth="1"/>' . "\n";
    }
    $sheet_xml .= '  </cols>' . "\n";
    $sheet_xml .= '  <sheetData>' . "\n";
    
    // Header row with background styling
    $sheet_xml .= '    <row r="1" ht="25" customHeight="1">' . "\n";
    foreach ($headers as $col_idx => $header) {
        $cell_ref = chr(65 + $col_idx) . '1';
        $sheet_xml .= '      <c r="' . $cell_ref . '" s="1" t="inlineStr"><is><t>' . $xml_escape($header) . '</t></is></c>' . "\n";
    }
    $sheet_xml .= '    </row>' . "\n";

    // Data rows
    $row_num = 2;
    foreach ($rows as $row) {
        $sheet_xml .= '    <row r="' . $row_num . '">' . "\n";
        foreach ($row as $col_idx => $val) {
            $cell_ref = chr(65 + $col_idx) . $row_num;
            $sheet_xml .= '      <c r="' . $cell_ref . '" t="inlineStr"><is><t>' . $xml_escape($val) . '</t></is></c>' . "\n";
        }
        $sheet_xml .= '    </row>' . "\n";
        $row_num++;
    }
    $sheet_xml .= '  </sheetData>' . "\n";
    $sheet_xml .= '</worksheet>';

    // Build Styles XML with font family Arial, size 11, bold, color white, fill #1E293B for headers
    $styles_xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' . "\n";
    $styles_xml .= '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' . "\n";
    $styles_xml .= '  <fonts count="2">' . "\n";
    $styles_xml .= '    <font><sz val="11"/><name val="Calibri"/><family val="2"/></font>' . "\n";
    $styles_xml .= '    <font><sz val="11"/><name val="Arial"/><family val="2"/><b/><color rgb="FFFFFFFF"/></font>' . "\n";
    $styles_xml .= '  </fonts>' . "\n";
    $styles_xml .= '  <fills count="3">' . "\n";
    $styles_xml .= '    <fill><patternFill patternType="none"/></fill>' . "\n";
    $styles_xml .= '    <fill><patternFill patternType="gray125"/></fill>' . "\n";
    $styles_xml .= '    <fill><patternFill patternType="solid"><fgColor rgb="FF1E293B"/><bgColor indexed="64"/></patternFill></fill>' . "\n";
    $styles_xml .= '  </fills>' . "\n";
    $styles_xml .= '  <borders count="1">' . "\n";
    $styles_xml .= '    <border><left/><right/><top/><bottom/></border>' . "\n";
    $styles_xml .= '  </borders>' . "\n";
    $styles_xml .= '  <cellStyleXfs count="1">' . "\n";
    $styles_xml .= '    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>' . "\n";
    $styles_xml .= '  </cellStyleXfs>' . "\n";
    $styles_xml .= '  <cellXfs count="2">' . "\n";
    $styles_xml .= '    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' . "\n";
    $styles_xml .= '    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1">' . "\n";
    $styles_xml .= '      <alignment horizontal="center" vertical="center"/>' . "\n";
    $styles_xml .= '    </xf>' . "\n";
    $styles_xml .= '  </cellXfs>' . "\n";
    $styles_xml .= '</styleSheet>';

    // Build Workbook XML
    $workbook_xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' . "\n";
    $workbook_xml .= '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' . "\n";
    $workbook_xml .= '  <sheets>' . "\n";
    $workbook_xml .= '    <sheet name="Approved Alumni" sheetId="1" r:id="rId1"/>' . "\n";
    $workbook_xml .= '  </sheets>' . "\n";
    $workbook_xml .= '</workbook>';

    // Build package relationships
    $rels_xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' . "\n";
    $rels_xml .= '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' . "\n";
    $rels_xml .= '  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' . "\n";
    $rels_xml .= '</Relationships>';

    // Build workbook relationships
    $workbook_rels_xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' . "\n";
    $workbook_rels_xml .= '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' . "\n";
    $workbook_rels_xml .= '  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' . "\n";
    $workbook_rels_xml .= '  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' . "\n";
    $workbook_rels_xml .= '</Relationships>';

    // Build Content Types
    $content_types_xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' . "\n";
    $content_types_xml .= '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' . "\n";
    $content_types_xml .= '  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' . "\n";
    $content_types_xml .= '  <Default Extension="xml" ContentType="application/xml"/>' . "\n";
    $content_types_xml .= '  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' . "\n";
    $content_types_xml .= '  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' . "\n";
    $content_types_xml .= '  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' . "\n";
    $content_types_xml .= '</Types>';

    // Create the ZIP/XLSX file
    $temp_file = tempnam(sys_get_temp_dir(), 'xlsx');
    $zip = new ZipArchive();
    if ($zip->open($temp_file, ZipArchive::CREATE | ZipArchive::OVERWRITE) === TRUE) {
        $zip->addFromString('[Content_Types].xml', $content_types_xml);
        $zip->addFromString('_rels/.rels', $rels_xml);
        $zip->addFromString('xl/_rels/workbook.xml.rels', $workbook_rels_xml);
        $zip->addFromString('xl/workbook.xml', $workbook_xml);
        $zip->addFromString('xl/styles.xml', $styles_xml);
        $zip->addFromString('xl/worksheets/sheet1.xml', $sheet_xml);
        $zip->close();

        $current_date = date("d-m-Y");
        $filename = "WIT Alumni report ($current_date).xlsx";

        header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        header('Content-Disposition: attachment; filename="' . $filename . '"');
        header('Content-Length: ' . filesize($temp_file));
        header('Cache-Control: max-age=0');

        readfile($temp_file);
        @unlink($temp_file);
        exit;
    } else {
        json_response(['success' => false, 'message' => 'Failed to generate Excel file.'], 500);
    }
}

// 9. Public: Get & Increment Visitor Count (GET /api/visitor-count)
if ($method === 'GET' && preg_match('#/api/visitor-count$#', $path)) {
    $counter_file = __DIR__ . '/visitor_count.txt';
    if (!file_exists($counter_file)) {
        file_put_contents($counter_file, '100'); // Baseline value
    }
    
    $db_handle = fopen($counter_file, 'c+');
    if ($db_handle) {
        flock($db_handle, LOCK_EX);
        $size = filesize($counter_file);
        $count = $size > 0 ? intval(fread($db_handle, $size)) : 100;
        
        // Prevent refresh double counting using a cookie (valid for 24 hours)
        if (!isset($_COOKIE['wit_visited'])) {
            $count++;
            ftruncate($db_handle, 0);
            rewind($db_handle);
            fwrite($db_handle, strval($count));
            fflush($db_handle);
            
            // Set cookie for 24 hours
            setcookie('wit_visited', '1', time() + 86400, '/');
        }
        
        flock($db_handle, LOCK_UN);
        fclose($db_handle);
        json_response(['success' => true, 'count' => $count]);
    } else {
        json_response(['success' => false, 'message' => 'Failed to access visitor counter.'], 500);
    }
}

// 10. Public: Verify Department Secret Code (POST /api/alumni/verify-dept-code)
if ($method === 'POST' && preg_match('#/api/alumni/verify-dept-code$#', $path)) {
    $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;
    $secret_code = isset($input['secret_code']) ? trim(strtoupper($input['secret_code'])) : '';

    $DEPT_SECRET_CODES = [
        'CSE' => [
            'name' => 'Computer Science and Engineering',
            'aliases' => [
                'Computer Science and Engineering',
                'Computer Science & Engineering',
                'Computer Technology',
                'Computer Technology '
            ]
        ],
        'CT' => [
            'name' => 'Computer Science and Engineering',
            'aliases' => [
                'Computer Science and Engineering',
                'Computer Science & Engineering',
                'Computer Technology',
                'Computer Technology '
            ]
        ],
        'CIVIL' => [
            'name' => 'Civil Engineering',
            'aliases' => [
                'Civil Engineering',
                'Civil Engineering ',
                'Construction Technology',
                'Construction Technology '
            ]
        ],
        'CONST' => [
            'name' => 'Civil Engineering',
            'aliases' => [
                'Civil Engineering',
                'Civil Engineering ',
                'Construction Technology',
                'Construction Technology '
            ]
        ],
        'MECH' => [
            'name' => 'Mechanical Engineering',
            'aliases' => [
                'Mechanical Engineering',
                'Mechanical Engineering ',
                'Mechanical and Automation Engineering',
                'Mechanical & Automation Engineering',
                'Environmental Engineering',
                'Environmental Engineering ',
                'Industrial Electronics Engineering',
                'Industrial Electronics Engineering ',
                'Industrial Engineering',
                'Production Engineering',
                'Production Engineering '
            ]
        ],
        'ENV' => [
            'name' => 'Mechanical Engineering',
            'aliases' => [
                'Mechanical Engineering',
                'Mechanical Engineering ',
                'Mechanical and Automation Engineering',
                'Mechanical & Automation Engineering',
                'Environmental Engineering',
                'Environmental Engineering ',
                'Industrial Electronics Engineering',
                'Industrial Electronics Engineering ',
                'Industrial Engineering',
                'Production Engineering',
                'Production Engineering '
            ]
        ],
        'IND' => [
            'name' => 'Mechanical Engineering',
            'aliases' => [
                'Mechanical Engineering',
                'Mechanical Engineering ',
                'Mechanical and Automation Engineering',
                'Mechanical & Automation Engineering',
                'Environmental Engineering',
                'Environmental Engineering ',
                'Industrial Electronics Engineering',
                'Industrial Electronics Engineering ',
                'Industrial Engineering',
                'Production Engineering',
                'Production Engineering '
            ]
        ],
        'PROD' => [
            'name' => 'Mechanical Engineering',
            'aliases' => [
                'Mechanical Engineering',
                'Mechanical Engineering ',
                'Mechanical and Automation Engineering',
                'Mechanical & Automation Engineering',
                'Environmental Engineering',
                'Environmental Engineering ',
                'Industrial Electronics Engineering',
                'Industrial Electronics Engineering ',
                'Industrial Engineering',
                'Production Engineering',
                'Production Engineering '
            ]
        ],
        'ECM' => [
            'name' => 'Electronics & Computer',
            'aliases' => [
                'Electronics & Computer',
                'Electronics & Computer ',
                'Electronics and Computer Engineering',
                'Electronics & Computer Engineering',
                'Electronics and Computer Science',
                'Electronics & Computer Science',
                'ECS',
                'Electronics Engineering',
                'Electronics Engineering '
            ]
        ],
        'ECS' => [
            'name' => 'Electronics & Computer',
            'aliases' => [
                'Electronics & Computer',
                'Electronics & Computer ',
                'Electronics and Computer Engineering',
                'Electronics & Computer Engineering',
                'Electronics and Computer Science',
                'Electronics & Computer Science',
                'ECS',
                'Electronics Engineering',
                'Electronics Engineering '
            ]
        ],
        'ELEC' => [
            'name' => 'Electronics & Computer',
            'aliases' => [
                'Electronics & Computer',
                'Electronics & Computer ',
                'Electronics and Computer Engineering',
                'Electronics & Computer Engineering',
                'Electronics and Computer Science',
                'Electronics & Computer Science',
                'ECS',
                'Electronics Engineering',
                'Electronics Engineering '
            ]
        ],
        'ENTC' => [
            'name' => 'Electronics and Telecommunication',
            'aliases' => [
                'Electronics and Telecommunication',
                'Electronics and Telecommunication Engineering',
                'Electronics & Telecommunication',
                'Electronics & Telecommunication Engineering'
            ]
        ],
        'IT' => [
            'name' => 'Information Technology',
            'aliases' => [
                'Information Technology',
                'Information Technology '
            ]
        ],
        'AIML' => [
            'name' => 'Artificial Intelligence and Machine Learning',
            'aliases' => [
                'Artificial Intelligence and Machine Learning',
                'Artificial Intelligence & Machine Learning',
                'AI & ML'
            ]
        ]
    ];

    if (isset($DEPT_SECRET_CODES[$secret_code])) {
        $dept = $DEPT_SECRET_CODES[$secret_code];
        json_response([
            'success' => true,
            'message' => 'Secret code verified successfully!',
            'code' => $secret_code,
            'department' => [
                'name' => $dept['name'],
                'aliases' => $dept['aliases']
            ]
        ]);
    } else {
        json_response([
            'success' => false,
            'message' => 'Invalid secret code. Please check and try again.'
        ], 401);
    }
}

// ── OTP Store Helpers ─────────────────────────────────────────────────────────

function otp_store_read() {
    if (!file_exists(OTP_STORE_FILE)) return [];
    $content = @file_get_contents(OTP_STORE_FILE);
    return $content ? (json_decode($content, true) ?: []) : [];
}

function otp_store_write($data) {
    file_put_contents(OTP_STORE_FILE, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
}

function otp_email_key($email) {
    return md5(strtolower(trim($email)));
}

// ── Route 12: POST /api/alumni/request-otp ───────────────────────────────────
// Alumni enters their registered email → OTP is sent to that email
if ($method === 'POST' && preg_match('#/api/alumni/request-otp$#', $path)) {
    $input = json_decode(file_get_contents('php://input'), true) ?: [];
    $email = isset($input['email']) ? strtolower(trim($input['email'])) : '';

    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        json_response(['success' => false, 'message' => 'Please provide a valid email address.'], 400);
    }

    // Check email exists in DB (approved alumni only)
    $all = db_get_all();
    $found = null;
    foreach ($all as $r) {
        if (strtolower(trim($r['email'] ?? '')) === $email && ($r['status'] ?? '') === 'Approved') {
            $found = $r;
            break;
        }
    }

    if (!$found) {
        json_response(['success' => false, 'message' => 'No approved alumni record found for this email address.'], 404);
    }

    // Generate 6-digit OTP
    $otp = str_pad((string) random_int(100000, 999999), 6, '0', STR_PAD_LEFT);
    $expires_at = time() + OTP_EXPIRY_SECONDS;

    // Store OTP (keyed by md5 of email for privacy)
    $store = otp_store_read();
    $key = otp_email_key($email);
    $store[$key] = [
        'email'      => $email,
        'otp'        => password_hash($otp, PASSWORD_BCRYPT),
        'token'      => null,
        'expires_at' => $expires_at,
        'verified'   => false,
    ];
    otp_store_write($store);

    // Send email with OTP
    $name = $found['name'] ?? 'Alumni';
    $subject = 'Your WIT Alumni Profile Update OTP';
    $body = "Dear {$name},\r\n\r\n"
          . "You have requested to update your WIT Alumni profile.\r\n\r\n"
          . "Your One-Time Password (OTP) is: {$otp}\r\n\r\n"
          . "This OTP is valid for " . (OTP_EXPIRY_SECONDS / 60) . " minutes.\r\n\r\n"
          . "If you did not request this, please ignore this email.\r\n\r\n"
          . "Regards,\r\nWalchand Institute of Technology, Solapur";
    $headers = "From: noreply@witsolapur.org\r\n"
             . "Reply-To: noreply@witsolapur.org\r\n"
             . "X-Mailer: PHP/" . phpversion();

    $sent = mail($email, $subject, $body, $headers);

    if ($sent) {
        json_response(['success' => true, 'message' => "OTP sent to {$email}. Check your inbox."]);
    } else {
        // mail() failed (common on localhost) — send OTP in response for dev mode only
        // In production, remove 'otp' from the response
        json_response([
            'success'  => true,
            'message'  => "OTP could not be emailed (mail server unavailable). For testing, use the OTP below.",
            'dev_otp'  => $otp
        ]);
    }
}

// ── Route 13: POST /api/alumni/verify-otp ────────────────────────────────────
// Alumni submits email + OTP → gets back a short-lived token + their current data
if ($method === 'POST' && preg_match('#/api/alumni/verify-otp$#', $path)) {
    $input = json_decode(file_get_contents('php://input'), true) ?: [];
    $email = strtolower(trim($input['email'] ?? ''));
    $otp   = trim($input['otp'] ?? '');

    if (empty($email) || empty($otp)) {
        json_response(['success' => false, 'message' => 'Email and OTP are required.'], 400);
    }

    $store = otp_store_read();
    $key   = otp_email_key($email);

    if (!isset($store[$key])) {
        json_response(['success' => false, 'message' => 'No OTP requested for this email. Please request a new one.'], 404);
    }

    $entry = $store[$key];

    if (time() > $entry['expires_at']) {
        unset($store[$key]);
        otp_store_write($store);
        json_response(['success' => false, 'message' => 'OTP has expired. Please request a new one.'], 410);
    }

    if (!password_verify($otp, $entry['otp'])) {
        json_response(['success' => false, 'message' => 'Invalid OTP. Please try again.'], 401);
    }

    // OTP is valid — generate a secure session token (valid for same expiry window)
    $token = bin2hex(random_bytes(24));
    $store[$key]['token']    = password_hash($token, PASSWORD_BCRYPT);
    $store[$key]['verified'] = true;
    otp_store_write($store);

    // Fetch current alumni data (exclude internal fields)
    $all = db_get_all();
    $alumnus = null;
    foreach ($all as $r) {
        if (strtolower(trim($r['email'] ?? '')) === $email) {
            $alumnus = $r;
            break;
        }
    }

    json_response([
        'success' => true,
        'message' => 'OTP verified successfully.',
        'token'   => $token,
        'alumni'  => [
            'name'            => $alumnus['name']            ?? '',
            'email'           => $alumnus['email']           ?? '',
            'mobile_number'   => $alumnus['mobile_number']   ?? '',
            'department'      => $alumnus['department']      ?? '',
            'graduation_year' => $alumnus['graduation_year'] ?? '',
            'designation'     => $alumnus['designation']     ?? '',
            'company'         => $alumnus['company']         ?? '',
            'image_url'       => $alumnus['image_url']       ?? '',
        ]
    ]);
}

// ── Route 14: POST /api/alumni/update ────────────────────────────────────────
// Alumni submits updated data + token → record is updated in DB
if ($method === 'POST' && preg_match('#/api/alumni/update$#', $path)) {
    // multipart/form-data
    $email = strtolower(trim($_POST['email'] ?? ''));
    $token = trim($_POST['token'] ?? '');

    if (empty($email) || empty($token)) {
        json_response(['success' => false, 'message' => 'Email and update token are required.'], 400);
    }

    // Validate token
    $store = otp_store_read();
    $key   = otp_email_key($email);

    if (!isset($store[$key]) || !$store[$key]['verified'] || !$store[$key]['token']) {
        json_response(['success' => false, 'message' => 'Session expired or invalid. Please verify your OTP again.'], 401);
    }

    $entry = $store[$key];

    if (time() > $entry['expires_at']) {
        unset($store[$key]);
        otp_store_write($store);
        json_response(['success' => false, 'message' => 'Update session has expired. Please start again.'], 410);
    }

    if (!password_verify($token, $entry['token'])) {
        json_response(['success' => false, 'message' => 'Invalid update token. Please verify your OTP again.'], 401);
    }

    // Collect updatable fields
    $allowed_fields = ['name', 'mobile_number', 'department', 'graduation_year', 'designation', 'company'];
    $updates = [];
    foreach ($allowed_fields as $field) {
        if (isset($_POST[$field]) && trim($_POST[$field]) !== '') {
            $updates[$field] = trim($_POST[$field]);
        }
    }

    if (empty($updates) && (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK)) {
        json_response(['success' => false, 'message' => 'No changes submitted.'], 400);
    }

    // Handle optional new profile image
    $new_image_url = null;
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $img = $_FILES['image'];
        $ext = strtolower(pathinfo($img['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, ALLOWED_EXTENSIONS)) {
            json_response(['success' => false, 'message' => 'Invalid image format.'], 400);
        }
        $uuid_hex      = str_replace('-', '', generate_uuid());
        $new_filename  = $uuid_hex . '.' . $ext;
        $new_filepath  = UPLOAD_DIR . '/' . $new_filename;
        if (!move_uploaded_file($img['tmp_name'], $new_filepath)) {
            json_response(['success' => false, 'message' => 'Failed to save new profile photo.'], 500);
        }
        $protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' || $_SERVER['SERVER_PORT'] == 443) ? 'https://' : 'http://';
        $host     = $_SERVER['HTTP_HOST'];
        $api_pos  = strpos($path, '/api/');
        $base     = $api_pos !== false ? substr($path, 0, $api_pos) : dirname($path);
        $base     = rtrim(str_replace('/index.php', '', $base), '/');
        $new_image_url = $protocol . $host . $base . '/alumni_images/' . $new_filename;
    }

    // Update record in DB
    $db_handle = fopen(DB_FILE, 'c+');
    if (!$db_handle) {
        json_response(['success' => false, 'message' => 'Database access error.'], 500);
    }

    flock($db_handle, LOCK_EX);
    $size    = filesize(DB_FILE);
    $records = [];
    if ($size > 0) {
        $content = fread($db_handle, $size);
        $records = json_decode($content, true) ?: [];
    }

    $updated = false;
    $old_image = null;
    foreach ($records as &$r) {
        if (strtolower(trim($r['email'] ?? '')) === $email) {
            foreach ($updates as $field => $value) {
                $r[$field] = $value;
            }
            if ($new_image_url) {
                $old_image = $r['image_url'] ?? null;
                $r['image_url'] = $new_image_url;
            }
            $r['updated_at'] = date('Y-m-d H:i:s');
            $updated = true;
            break;
        }
    }
    unset($r);

    if ($updated) {
        ftruncate($db_handle, 0);
        rewind($db_handle);
        fwrite($db_handle, json_encode($records, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
        fflush($db_handle);
    }
    flock($db_handle, LOCK_UN);
    fclose($db_handle);

    if (!$updated) {
        json_response(['success' => false, 'message' => 'Alumni record not found.'], 404);
    }

    // Delete old image if replaced
    if ($old_image) {
        $old_parts = explode('/', $old_image);
        $old_fname = end($old_parts);
        $old_path  = UPLOAD_DIR . '/' . $old_fname;
        if ($old_fname && file_exists($old_path)) {
            @unlink($old_path);
        }
    }

    // Invalidate the OTP/token so it can't be reused
    unset($store[$key]);
    otp_store_write($store);

    json_response(['success' => true, 'message' => 'Your profile has been updated successfully!']);
}

// 11. Route Not Found
json_response(['success' => false, 'message' => 'API route not found: ' . $path], 404);


