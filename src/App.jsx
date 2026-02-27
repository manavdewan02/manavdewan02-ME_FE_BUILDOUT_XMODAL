import { useState } from "react";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    dob: "",
    phone: "",
  });

  // For "fill out this field" messages
  const [errors, setErrors] = useState({
    username: "",
    email: "",
    dob: "",
    phone: "",
  });

  const openModal = () => {
    setIsOpen(true);
    setErrors({ username: "", email: "", dob: "", phone: "" });
  };

  const closeModal = () => {
    setIsOpen(false);
    setForm({ username: "", email: "", dob: "", phone: "" });
    setErrors({ username: "", email: "", dob: "", phone: "" });
  };

  const handleOverlayClick = (e) => {
    // Close only when clicking outside modal-content (on overlay)
    if (e.target.classList.contains("modal")) {
      closeModal();
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));

    // Clear required error as user types
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const validateRequiredFields = () => {
    const newErrors = { username: "", email: "", dob: "", phone: "" };
    let ok = true;

    if (!form.username.trim()) {
      newErrors.username = "Please fill out this field.";
      ok = false;
    }
    if (!form.email.trim()) {
      newErrors.email = "Please fill out this field.";
      ok = false;
    }
    if (!form.dob.trim()) {
      newErrors.dob = "Please fill out this field.";
      ok = false;
    }
    if (!form.phone.trim()) {
      newErrors.phone = "Please fill out this field.";
      ok = false;
    }

    setErrors(newErrors);
    return ok;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1) Required checks
    if (!validateRequiredFields()) return;

    // 2) Email check (must contain @)
    if (!form.email.includes("@")) {
      alert("Invalid email. Please check your email address.");
      return;
    }

    // 3) Phone check (10 digits)
    const digitsOnly = form.phone.replace(/\D/g, "");
    if (digitsOnly.length !== 10) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return;
    }

    // 4) DOB not in future
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dobDate = new Date(form.dob);
    // If invalid date string (extra safety)
    if (isNaN(dobDate.getTime())) {
      alert("Invalid date of birth. Date of birth cannot be in the future.");
      return;
    }

    dobDate.setHours(0, 0, 0, 0);
    if (dobDate > today) {
      alert("Invalid date of birth. Date of birth cannot be in the future.");
      return;
    }

    // ✅ If everything valid, close modal and reset to initial render
    closeModal();
  };

  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      {!isOpen && (
        <button onClick={openModal}>Open Form</button>
      )}

      {isOpen && (
        <div className="modal" onClick={handleOverlayClick}>
          <div className="modal-content">
            <h2>Fill Details</h2>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 12 }}>
                <label htmlFor="username">Username:</label>
                <br />
                <input
                  id="username"
                  type="text"
                  value={form.username}
                  onChange={handleChange}
                />
                {errors.username && (
                  <p style={{ color: "red", margin: "6px 0 0" }}>
                    {errors.username}
                  </p>
                )}
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="email">Email:</label>
                <br />
                <input
                  id="email"
                  type="text"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p style={{ color: "red", margin: "6px 0 0" }}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="dob">Date of Birth:</label>
                <br />
                <input
                  id="dob"
                  type="date"
                  value={form.dob}
                  onChange={handleChange}
                />
                {errors.dob && (
                  <p style={{ color: "red", margin: "6px 0 0" }}>
                    {errors.dob}
                  </p>
                )}
              </div>

              <div style={{ marginBottom: 12 }}>
                <label htmlFor="phone">Phone:</label>
                <br />
                <input
                  id="phone"
                  type="text"
                  value={form.phone}
                  onChange={handleChange}
                />
                {errors.phone && (
                  <p style={{ color: "red", margin: "6px 0 0" }}>
                    {errors.phone}
                  </p>
                )}
              </div>

              <button className="submit-button" type="submit">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}