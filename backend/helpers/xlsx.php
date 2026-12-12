<?php
// Makes a simple, nicely formatted .xlsx file with no extra libraries

// Excel column letter: 0 = A, 1 = B ...
function xl_col($i) {
    return chr(65 + $i);
}

// One cell. Text is saved as text, so nothing can run as a formula.
function xl_cell($ref, $value, $style, $number = false) {
    if ($value === null || $value === '') {
        return '<c r="' . $ref . '" s="' . $style . '"/>';
    }
    if ($number) {
        return '<c r="' . $ref . '" s="' . $style . '"><v>' . $value . '</v></c>';
    }
    $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', (string) $value);
    $text = htmlspecialchars($text, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    return '<c r="' . $ref . '" s="' . $style . '" t="inlineStr"><is><t xml:space="preserve">' . $text . '</t></is></c>';
}

// Style numbers used below (see styles.xml)
const XL_HEADER = 1, XL_TEXT = 2, XL_WRAP = 3, XL_DATE = 4, XL_CENTER = 5, XL_NEW = 6, XL_READ = 7;

/**
 * Sends an .xlsx file to the browser.
 * $headers: column titles, $widths: column widths,
 * $rows: each row is a list of [value, style, isNumber]
 */
function xlsx_download($filename, $sheetName, $headers, $widths, $rows) {
    $cols  = count($headers);
    $last  = xl_col($cols - 1);
    $count = count($rows) + 1;

    // Header row
    $sheetRows = '<row r="1" ht="26" customHeight="1">';
    foreach ($headers as $i => $title) {
        $sheetRows .= xl_cell(xl_col($i) . '1', $title, XL_HEADER);
    }
    $sheetRows .= '</row>';

    // Data rows
    foreach ($rows as $n => $row) {
        $r = $n + 2;
        $sheetRows .= '<row r="' . $r . '">';
        foreach ($row as $i => [$value, $style, $number]) {
            $sheetRows .= xl_cell(xl_col($i) . $r, $value, $style, $number);
        }
        $sheetRows .= '</row>';
    }

    $colXml = '';
    foreach ($widths as $i => $w) {
        $colXml .= '<col min="' . ($i + 1) . '" max="' . ($i + 1) . '" width="' . $w . '" customWidth="1"/>';
    }

    $ns = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    $head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';

    $sheet = $head . '<worksheet xmlns="' . $ns . '">'
        . '<sheetViews><sheetView workbookViewId="0" showGridLines="0">'
        . '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'
        . '<sheetFormatPr defaultRowHeight="20"/>'
        . '<cols>' . $colXml . '</cols>'
        . '<sheetData>' . $sheetRows . '</sheetData>'
        . '<autoFilter ref="A1:' . $last . $count . '"/>'
        . '<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>'
        . '<pageSetup orientation="landscape" fitToHeight="0"/>'
        . '</worksheet>';

    $workbook = $head . '<workbook xmlns="' . $ns . '" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
        . '<sheets><sheet name="' . htmlspecialchars($sheetName, ENT_XML1) . '" sheetId="1" r:id="rId1"/></sheets>'
        . '<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">\'' . $sheetName . '\'!$A$1:$' . $last . '$' . $count . '</definedName></definedNames>'
        . '</workbook>';

    // Fonts, fills, borders and the cell styles
    $border = '<border><left style="thin"><color rgb="FFD9DDE6"/></left><right style="thin"><color rgb="FFD9DDE6"/></right>'
        . '<top style="thin"><color rgb="FFD9DDE6"/></top><bottom style="thin"><color rgb="FFD9DDE6"/></bottom><diagonal/></border>';
    $xf = fn($font, $fill, $numFmt, $align) => '<xf numFmtId="' . $numFmt . '" fontId="' . $font . '" fillId="' . $fill . '" borderId="1" xfId="0"'
        . ' applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"' . ($numFmt ? ' applyNumberFormat="1"' : '') . '>' . $align . '</xf>';
    $top    = '<alignment vertical="top" horizontal="left"/>';
    $center = '<alignment vertical="top" horizontal="center"/>';
    $styles = $head . '<styleSheet xmlns="' . $ns . '">'
        . '<numFmts count="1"><numFmt numFmtId="164" formatCode="dd-mmm-yyyy hh:mm AM/PM"/></numFmts>'
        . '<fonts count="4">'
        . '<font><sz val="11"/><color rgb="FF273247"/><name val="Calibri"/></font>'
        . '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>'
        . '<font><b/><sz val="11"/><color rgb="FFE8307A"/><name val="Calibri"/></font>'
        . '<font><sz val="11"/><color rgb="FF687386"/><name val="Calibri"/></font>'
        . '</fonts>'
        . '<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'
        . '<fill><patternFill patternType="solid"><fgColor rgb="FF1C2C4B"/><bgColor indexed="64"/></patternFill></fill>'
        . '<fill><patternFill patternType="solid"><fgColor rgb="FFFFF4F8"/><bgColor indexed="64"/></patternFill></fill></fills>'
        . '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>' . $border . '</borders>'
        . '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        . '<cellXfs count="8">'
        . '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
        . $xf(1, 2, 0, '<alignment vertical="center" horizontal="center" wrapText="1"/>')
        . $xf(0, 0, 0, $top)
        . $xf(0, 0, 0, '<alignment vertical="top" horizontal="left" wrapText="1"/>')
        . $xf(0, 0, 164, $top)
        . $xf(0, 0, 0, $center)
        . $xf(2, 3, 0, $center)
        . $xf(3, 0, 0, $center)
        . '</cellXfs>'
        . '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'
        . '</styleSheet>';

    $contentTypes = $head . '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        . '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        . '<Default Extension="xml" ContentType="application/xml"/>'
        . '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
        . '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
        . '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
        . '</Types>';
    $rels = $head . '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        . '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
    $wbRels = $head . '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        . '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>'
        . '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';

    // Pack everything into a zip (an .xlsx file is a zip)
    $tmp = tempnam(sys_get_temp_dir(), 'xlsx');
    $zip = new ZipArchive();
    $zip->open($tmp, ZipArchive::OVERWRITE);
    $zip->addFromString('[Content_Types].xml', $contentTypes);
    $zip->addFromString('_rels/.rels', $rels);
    $zip->addFromString('xl/workbook.xml', $workbook);
    $zip->addFromString('xl/_rels/workbook.xml.rels', $wbRels);
    $zip->addFromString('xl/styles.xml', $styles);
    $zip->addFromString('xl/worksheets/sheet1.xml', $sheet);
    $zip->close();

    header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    header('Content-Disposition: attachment; filename="' . $filename . '"');
    header('Content-Length: ' . filesize($tmp));
    header('Cache-Control: no-store');
    readfile($tmp);
    unlink($tmp);
    exit;
}
