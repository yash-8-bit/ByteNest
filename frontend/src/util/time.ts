


export const utcToIndian = (date: string) => {
    const utcDate = new Date(date);

    const istString = utcDate.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
    });
    return istString
}

export const IsExpired = (date: string) => {
    const targetDate = new Date(date); 

    const isGone = targetDate.getTime() < Date.now();
    return isGone
}