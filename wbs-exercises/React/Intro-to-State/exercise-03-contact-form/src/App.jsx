import { useState } from "react";

const App = () => {
  // One piece of state for the whole form.
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Every input shares this handler: its `name` attribute says which key to update.
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    // TODO:
    // 1. Stop the browser from reloading the page.
    e.preventDefault();
    // 2. Check that every field in `form` has data (ignore whitespace-only).
    //    If any is empty: alert() and stop.
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.message.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }
    // 3. Otherwise console.log the form data.
    console.log(form);
  };

  const labelClass = "block text-sm font-medium text-gray-700";
  const inputClass =
    "mt-1 block w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow space-y-4 max-w-md mx-auto"
    >
      <h1 className="text-2xl font-bold">Contact us</h1>
      <label className={labelClass}>
        Name
        <input
          className={inputClass}
          name="name"
          value={form.name}
          onChange={handleChange}
        />
      </label>
      <label className={labelClass}>
        Email
        <input
          className={inputClass}
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
      </label>
      <label className={labelClass}>
        Telephone
        <input
          className={inputClass}
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />
      </label>
      <label className={labelClass}>
        Message
        <textarea
          className={inputClass}
          rows={4}
          name="message"
          value={form.message}
          onChange={handleChange}
        />
      </label>
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded"
      >
        Send
      </button>
    </form>
  );
};

export default App;
