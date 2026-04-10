export const getAllFromLocalStorage = (key) => {
    try {
        const data = localStorage.getItem(key);
        const parsedData = data ? JSON.parse(data) : [];

        return Array.isArray(parsedData) ? parsedData.filter(Boolean) : [];
    } catch (error) {
        console.error("Invalid localStorage data:", error);
        return [];
    }
};

export const addToLocalStorage = (key, item) => {
    const allData = getAllFromLocalStorage(key);

    const exists = allData.find(bk => bk.bookId === item.bookId);

    if (exists) {
        return {
            updatedData: allData,
            added: false
        };
    }

    const newData = [...allData, item];
    localStorage.setItem(key, JSON.stringify(newData));

    return {
        updatedData: newData,
        added: true
    };
};

export const removeFromLocalStorage = (key, bookId) => {
    const data = getAllFromLocalStorage(key);

    const updated = data.filter(book => book.bookId !== bookId);

    localStorage.setItem(key, JSON.stringify(updated));

    return updated;
};