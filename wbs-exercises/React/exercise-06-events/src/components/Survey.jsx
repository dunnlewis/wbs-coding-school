/* Add Elements: Inside the App component, create a <form> that contains:

Name – text input
Email – text input (we will validate with JS)
Message – textarea
Submit button
Click Event
Create a button element, and add a click event handler to show an alert with a message of your choice when clicked.
Change Event
Create a text input, and add a change event handler to log the current value of the input. If the input's value is equal to "secretcodeunlocked", show an alert with a secret message of your choice
Submit Event
Add Elements: Inside the App component, create a <form> that contains:

Name – text input
Email – text input (we will validate with JS)
Message – textarea
Submit button
Labels: Inputs should have labels for accessibility.

Assign Events: Attach a single handleSubmit function to the form’s onSubmit event.

Implement the Handler:

Call event.preventDefault().
Read the field values via event.target.elements , you can pass a name attribute to your inputs and even the button so you can access them by name, e.g. event.target.elements.color or event.target.elements.age
console.log() an object containing all collected values.
Show alert("Thanks for completing the survey!").
Reset the form
Add Validation

Validate inside the handler (JavaScript Form Validation)

Name is not empty

Name must be at least 2 characters long.

Email is not empty

Email must include the @ character

Message must not be empty

Message must be at least 5 characters long.

If any validation fails:

Show an alert with sensible feedback.
Bonus: Disable the button as soon as possible from within the handler. If validations fail, re-enable it for subsequent submissions. If validations succeed, set a timer for 3 seconds before re-enabling it (use setTimeout) to simulate processing.

 */

const Survey = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, email, message } = event.target.elements;

    // Validation
    if (!name.value || name.value.length < 2) {
      alert("Name must be at least 2 characters long.");
      return;
    }
    if (!email.value || !email.value.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    if (!message.value || message.value.length < 5) {
      alert("Message must be at least 5 characters long.");
      return;
    }

    console.log({
      name: name.value,
      email: email.value,
      message: message.value,
    });

    alert("Thanks for completing the survey!");
    event.target.reset();
  };

  return (
    <article className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow">
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
        <label className="flex flex-col text-sm font-semibold text-gray-700">
          Name:
          <input
            type="text"
            name="name"
            className="mt-1 px-3 py-2 border border-gray-300 rounded font-normal focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </label>
        <label className="flex flex-col text-sm font-semibold text-gray-700">
          Email:
          <input
            type="text"
            name="email"
            className="mt-1 px-3 py-2 border border-gray-300 rounded font-normal focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </label>
        <label className="flex flex-col text-sm font-semibold text-gray-700">
          Message:
          <textarea
            name="message"
            rows="4"
            className="mt-1 px-3 py-2 border border-gray-300 rounded font-normal focus:outline-none focus:ring-2 focus:ring-yellow-500"
          ></textarea>
        </label>
        <button
          type="submit"
          className="w-full py-2 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold rounded"
        >
          Submit
        </button>
      </form>
    </article>
  );
};

export default Survey;
