import { useReducer } from "react";
import { formReducer, initialState } from "./reducer";

function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { step, formData, isSubmitted } = state;

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = () => {
    dispatch({ type: "SUBMIT_FORM" });
  };

  return (
    <div style={{ width: "400px", margin: "40px auto" }}>
      <h2>Multi-Step Registration</h2>
      <p>Step {step} of 3</p>

      {/* STEP 1 */}
      {step === 1 && (
        <>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
          <br /><br />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <br /><br />
          <button
            onClick={() => dispatch({ type: "NEXT_STEP" })}
            disabled={!formData.name || !formData.email}
          >
            Next
          </button>
        </>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
          />
          <br /><br />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          <br /><br />
          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>{" "}
          <button
            onClick={() => dispatch({ type: "NEXT_STEP" })}
            disabled={!formData.username || !formData.password}
          >
            Next
          </button>
        </>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <>
          <h3>Review Details</h3>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Username:</strong> {formData.username}</p>

          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>{" "}
          <button onClick={handleSubmit}>Submit</button>
        </>
      )}

      {/* SUBMITTED STATE */}
      {isSubmitted && (
        <>
          <h3>✅ Form Submitted Successfully!</h3>
          <button onClick={() => dispatch({ type: "RESET_FORM" })}>
            Register Again
          </button>
        </>
      )}
    </div>
  );
}

export default App;

