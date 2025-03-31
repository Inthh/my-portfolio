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