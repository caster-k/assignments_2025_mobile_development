import React, { useState } from "react";
// importing all the modules from react-native
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Alert,
  TouchableOpacity,
} from "react-native";

// creating a function component named App
const App = () => {
  const [firstName, setFirstName] = useState(""); // variables for storing user input i.e., first name
  const [lastName, setLastName] = useState(""); // variables for storing last name
  const [number, setNumber] = useState(""); // variables for storing user phone number
  const [password, setPassword] = useState(""); // variables for storing password
  const [confirmPassword, setConfirmPassword] = useState(""); // variables for storing confirm password

  const handleSubmit = () => {
    //when clicked on create account button, it will check if all fields are filled and passwords match
    //if not, it will show an alert
    if (!firstName || !lastName || !number || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }
    Alert.alert("Success!", "Account Created Successfully!");
  };

  // returning the view of the app
  return (
    // Main container view
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up Form</Text>

      {/* Styled Card View for Input Fields */}
      <View style={styles.card}>
        {/* First Name Input */}
        <TextInput
          style={styles.input}
          placeholder="First Name"
          value={firstName}
          onChangeText={setFirstName}
        />
        {/* Last Name Input */}
        <TextInput
          style={styles.input}
          placeholder="Last Name"
          value={lastName}
          onChangeText={setLastName}
        />
        {/* Phone Number Input */}
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          value={number}
          onChangeText={setNumber}
          keyboardType="phone-pad"
        />
        {/* Password Input */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {/* Confirm Password Input */}
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />
      </View>

      {/* Signup Button */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text
          style={{ color: "#fff", textAlign: "center", fontWeight: "bold" }}
        >
          Create Account
        </Text>
      </TouchableOpacity>
    </View>
  );
};

// defining styles for the app
// you can customize these styles as per your design requirements

const styles = StyleSheet.create({
  // main container style for the app
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  // title style for the sign up form
  title: {
    fontSize: 34,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
  // card style for the input fields container
  card: {
    backgroundColor: "#ffffffff",
    padding: 20,
    borderRadius: 15,
    elevation: 20, // adds shadow on Android
    shadowColor: "#f003c8ff", // adds shadow on iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.75,
    shadowRadius: 100,
    marginBottom: 20, // spacing before button
  },
  // input field styles
  input: {
    height: 45,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 10,
    backgroundColor: "#f2f2f2",
  },
  // style for the create account button
  button: {
    backgroundColor: "#dd15a1ff",
    padding: 15,
    borderRadius: 10,
  },
});
// exporting the App component as default export
export default App;
