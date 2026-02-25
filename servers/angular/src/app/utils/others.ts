export const getIconFromFile = (file: string): string => {
    const file_ext = file.split(".").pop()?.toLowerCase() ?? "";
    if (file_ext == "pdf") {
        return "/pdf.svg";
    } else if (file_ext == "docx") {
        return "/report.png";
    } else if (file_ext == "pptx") {
        return "/ppt.svg";
    }
    return "/report.png";
};

export function isDarkColor(hex: any) {
    if (!hex) return false;
    hex = hex.replace("#", "");
    if (hex.length === 3) {
        hex = hex.split("").map((char: any) => char + char).join("");
    }
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return luminance < 128;
}

export function removeUUID(fileName: string) {
    const uuidLength = 36 + 5;
    const fileExtensionIndex = fileName.lastIndexOf(".");
    if (fileExtensionIndex !== -1) {
        return (
            fileName.slice(0, fileName.length - uuidLength) +
            fileName.slice(fileExtensionIndex)
        );
    }
    return fileName;
}

export function sanitizeFilename(input: string | null | undefined, replacement = '') {
    let sanitized = (input ?? '').toString();
    sanitized = sanitized.replace(/\0/g, '');
    sanitized = sanitized.replace(/\.\./g, replacement);
    const illegalRe = /[\?<>\\:\*\|"]/g;
    const controlRe = /[\x00-\x1f\x80-\x9f]/g;
    const reservedRe = /^\.+$/;
    const windowsReservedRe = /^(con|prn|aux|nul|com\d|lpt\d)$/i;
    const windowsTrailingRe = /[\. ]+$/;

    sanitized = sanitized
        .replace(illegalRe, replacement)
        .replace(controlRe, replacement);

    const pathSegments = sanitized.split('/');
    const cleanedSegments = pathSegments.map(segment => {
        let cleanSegment = segment
            .replace(reservedRe, replacement)
            .replace(windowsReservedRe, replacement)
            .replace(windowsTrailingRe, replacement);
        cleanSegment = cleanSegment.replace(/\.\./g, replacement);
        return cleanSegment;
    });

    sanitized = cleanedSegments.join('/');
    sanitized = sanitized.replace(/\.\./g, replacement);
    sanitized = sanitized.replace(/\/+/g, '/');

    if (sanitized.length === 0) {
        sanitized = 'file';
    }

    return sanitized;
}
