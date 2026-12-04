export const validateForm = (form) => {
    const newErrors = {};
    // Trim username/email so whitespace-only input is treated as empty.
    const username = form.username?.trim();
    const email = form.email?.trim();

    if (!username) {
        newErrors.username = "Username is required";
    }

    if (!email) {
        newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
        newErrors.email = "Email address is invalid";
    }

    return newErrors;
};