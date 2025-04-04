export const splitTextWithBold = (text, boldText) => {
    const parts = text.split(boldText);
    const result = [];

    for (let i = 0; i < parts.length; i++) {
        result.push(parts[i]);
        if (i < parts.length - 1) {
            result.push(boldText); // Chèn lại boldText vào giữa
        }
    }

    return result;
}

export function formatTimestampToDate(timestamp) {
    const date = new Date(timestamp * 1000); // if timestamp is in seconds
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months start at 0
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}