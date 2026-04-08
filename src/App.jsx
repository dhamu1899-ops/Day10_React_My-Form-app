import { useReducer } from "react";
import "./App.css";

// Initial State
const initialState = {
  values: {
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zip: "",
    dob: "",
    gender: "",
  },
  errors: {},
};

// Reducer
function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        values: {
          ...state.values,
          [action.field]: action.value,
        },
      };

    case "SET_ERRORS":
      return {
        ...state,
        errors: action.payload,
      };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  // Validation
  const validate = () => {
    let errors = {};
    const v = state.values;

    if (!v.name) errors.name = "Name is required";
    if (!v.email || !v.email.includes("@"))
      errors.email = "Valid email required";
    if (!v.phone || v.phone.length < 10)
      errors.phone = "Phone must be 10 digits";
    if (!v.city) errors.city = "City required";
    if (!v.country) errors.country = "Country required";
    if (!v.gender) errors.gender = "Select gender";

    return errors;
  };

  // Handle Change
  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();

    if (Object.keys(errors).length > 0) {
      dispatch({ type: "SET_ERRORS", payload: errors });
    } else {
      console.log(state.values);
      alert("Form Submitted Successfully 🎉");
      dispatch({ type: "RESET_FORM" });
    }
  };

  return (
    <div className="container">
      <h1>Premium Registration Form</h1>

      <form onSubmit={handleSubmit} className="form">

        {/* Name */}
        <div className="form-group">
          <label>Name</label>
          <input name="name" onChange={handleChange} />
          <span>{state.errors.name}</span>
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email</label>
          <input name="email" onChange={handleChange} />
          <span>{state.errors.email}</span>
        </div>

        {/* Phone */}
        <div className="form-group">
          <label>Phone</label>
          <input name="phone" onChange={handleChange} />
          <span>{state.errors.phone}</span>
        </div>

        {/* Address */}
        <div className="form-group">
          <label>Address</label>
          <input name="address" onChange={handleChange} />
        </div>

        {/* City */}
        <div className="form-group">
          <label>City</label>
          <input name="city" onChange={handleChange} />
          <span>{state.errors.city}</span>
        </div>

        {/* State */}
        <div className="form-group">
          <label>State</label>
          <input name="state" onChange={handleChange} />
        </div>

        {/* Country */}
        <div className="form-group">
          <label>Country</label>
          <input name="country" onChange={handleChange} />
          <span>{state.errors.country}</span>
        </div>

        {/* Zip */}
        <div className="form-group">
          <label>Zip Code</label>
          <input name="zip" onChange={handleChange} />
        </div>

        {/* DOB */}
        <div className="form-group">
          <label>Date of Birth</label>
          <input type="date" name="dob" onChange={handleChange} />
        </div>

        {/* Gender */}
        <div className="form-group">
          <label>Gender</label>
          <select name="gender" onChange={handleChange}>
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <span>{state.errors.gender}</span>
        </div>

        <div className="buttons">
          <button type="submit">Submit</button>
          <button
            type="button"
            onClick={() => dispatch({ type: "RESET_FORM" })}
          >
            Reset
          </button>
        </div>

      </form>
    </div>
  );
}

export default App;