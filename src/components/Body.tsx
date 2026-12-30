import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom';

import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../utils/firebase.config'
import { useDispatch } from 'react-redux';
import { addUser, removeUser } from '../utils/userSlice';
import Login from "./Login"
import Browse from './Browse';

const Body = () => {
    const dispatch = useDispatch();
    const router = createBrowserRouter([
        {
            path: '/',
            Component: Login
        },
        {
            path: '/browse',
            Component: Browse
        }
    ]);
    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if(user) {
                const { uid, email, displayName, photoURL } =  user;
                dispatch(addUser({
                    uid: uid,
                    email: email,
                    displayName: displayName,
                    photoURL: photoURL
                }))

            } else {
                dispatch(removeUser());
            }
        })
    }, [])
  return (
    <RouterProvider router={router} />
  )
}

export default Body