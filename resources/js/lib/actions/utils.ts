
// Full Name.
export const getFullName = (first_name: string | undefined, last_name: string | undefined) => {
    return first_name + " " + last_name;
}

// Convert DOB to age.
export const getAge = (date: string | Date) => {
    const today = new Date();
    const dob = new Date(date);

    let AGE = today.getFullYear() - dob.getFullYear();

    const hasBirthdayPassed =
        today.getMonth() > dob.getMonth() ||
        (today.getMonth() === dob.getMonth() &&
            today.getDate() >= dob.getDate());

    if (!hasBirthdayPassed) {
        AGE--;
    }

    return AGE;
}

// Format date
export const formatDate = (date: string | Date | null) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};

export const formatDateAndTime = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

//Format Currency Amount
export const getAmount = (amount: string | number) => {

    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(Number(amount));
};

export const formatedValue = (value: string) => {
    if (!value) return '';
    const valArr = value.split("_");
    const format = valArr.map((v) => v.charAt(0).toLocaleUpperCase() + v.slice(1));
    const formatedValue = format.join(" ")
    return formatedValue;
}

export const getHiddenValue = (val: string) => {
    const numLen = val?.length ?? 0;
    return Array.from({ length: numLen }, () => "*").join("") + val.slice(numLen - 4);

}