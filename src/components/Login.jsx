
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../Firebase/firebase.init';
const googleProvider = new GoogleAuthProvider();

const Login = () => {

    const [user, setUser] = useState(null);

    const handleSignIn = () => {
        // console.log('google button clicked')/
        signInWithPopup(auth, googleProvider)
            .then(result => {
                console.log(result.user);
                setUser(result.user);
            })
            .catch(error => {
                console.log(error);
            })
    }

    const handleSignOut = () => {
        signOut(auth).then(() => {
            console.log('sign Out completed');
            setUser(null)
        })
            .catch(error => {
                console.log(error);
            })
    }
    return (
        <div>
            <h1>Please Login</h1>
            {/* <button onClick={handleSignIn}>Sing In With Google</button>
            <button onClick={handleSignOut}>Sign Out</button> */}

            {
                user ?
                    <button onClick={handleSignOut}>Sign Out</button>
                    :
                    <button onClick={handleSignIn}>Sing In With Google</button>
            }

            {user && <div>
                <h3>{user?.displayName}</h3>
                <h3>Email:{user.email}</h3>
                <img src={user.photoURL} alt="" />
            </div>}
        </div>
    );
};

export default Login;