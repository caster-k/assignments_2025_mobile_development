import React, { useState } from 'react';
//importing all the modules from react native
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { db } from './firebaseConfig'; // Import your firebaseConfig
import { ref, set, push } from 'firebase/database'; // Import required Firebase functions

//creating a functional component named App
const App = () => {
  const [firstName, setFirstName] = useState(''); //variables for storing user input i.e., first name, last name, phone number, password and confirm password
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async () => {
    //when clicked on create account button, it will check if all fields are filled and passwords match
    //if not, it will show an alert
    if (!firstName || !lastName || !phone || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    try {
      // Create a unique user entry under "users"
      const usersRef = ref(db, 'users');
      const newUserRef = push(usersRef);

      await set(newUserRef, {
        firstName,
        lastName,
        phone,
        password,
      });

      Alert.alert('Success!', 'Account Created Successfully!');
      setFirstName('');
      setLastName('');
      setPhone('');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert('Error', error.message);
      } else {
        Alert.alert('Error', 'An unknown error occurred');
      }
    }
  };

  // returning the view of the app
  return (
    // Main container view
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up Form</Text>

      {/* styled card view for input fields */}
      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="First Name"
          value={firstName}
          onChangeText={setFirstName}
        />
        <TextInput
          style={styles.input}
          placeholder="Last Name"
          value={lastName}
          onChangeText={setLastName}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />
      </View>
      {/* Signup button */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text
          style={{ color: '#fff', textAlign: 'center', fontWeight: 'bold' }}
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
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  // title style for the signup form
  title: {
    fontSize: 34,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  // card style for the input fields container
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    elevation: 20, //adds shadow for android
    shadowColor: '#f003c8ff', //adds shadow for ios
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.75,
    shadowRadius: 100,
    marginBottom: 20, //spacing between card and button
  },
  // input field styles
  input: {
    height: 45,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 10,
    backgroundColor: '#f2f2f2',
  },
  // style for the create account button
  button: {
    backgroundColor: '#dd15a1ff',
    padding: 15,
    borderRadius: 10,
  },
});

// exporting the App component as the default export
export default App;
