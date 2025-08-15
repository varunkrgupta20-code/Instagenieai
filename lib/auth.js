import { getFirebaseApp } from './firebaseClient';
export async function getAuthClient(){const a=getFirebaseApp();const {getAuth,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut}=await import('firebase/auth');const auth=getAuth(a);return {auth,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut};}
export async function signInWithGoogle(){const {auth,GoogleAuthProvider,signInWithPopup}=await getAuthClient();const p=new GoogleAuthProvider();return signInWithPopup(auth,p);}
export async function emailSignup(e,p){const {auth,createUserWithEmailAndPassword}=await getAuthClient();return createUserWithEmailAndPassword(auth,e,p);}
export async function emailLogin(e,p){const {auth,signInWithEmailAndPassword}=await getAuthClient();return signInWithEmailAndPassword(auth,e,p);}
export async function onAuth(cb){const {auth,onAuthStateChanged}=await getAuthClient();return onAuthStateChanged(auth,cb);}
export async function doSignOut(){const {auth,signOut}=await getAuthClient();return signOut(auth);}