import { sendEmailVerification, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { auth } from "../firebase-config"
import { userStore } from '../controllers/userStore'


function Login() {
    const [name, setName] = useState("")
    const [passWord, setPassWord] = useState("")
    const [mail, setMail] = useState("")
    const [ShowPassWord, setShowPassWord] = useState(false)
    const [loader, setLoader] = useState(false)
    const user = userStore(state => state.user)
    const addUser = userStore(state => state.addUser)
    const removeUser = userStore(state => state.removeUser)
    const navigate = useNavigate()

    //sousmission formulaire
    const formSubmit = async (e) => {
        e.preventDefault()
        try {

            setLoader(true)


            // connexion du compte utilisateur
            const data = await signInWithEmailAndPassword(auth, mail, passWord)

            //recup de donnee de l'utilisateur
            const user = data.user

            //envoie du compte dans le store
            addUser(user)

            //verification que le compte est validé
            if (!user.emailVerified) {
                //eamil de verification pour le compte qui veut être créé
                await sendEmailVerification(auth.currentUser)
                toast.error("Compte non verifié, un message de verification vous à été envoyer sur votre compte.")

                //deconnexion de l'ulisateur non verifié
                await signOut(auth)
                removeUser(user)
                return;

            }

            //message de validation
            toast.success(`Bienvenue ${user.displayName}`)

            //ouverture de l'appli
            navigate("/Budget")
        }
        catch (error) {
        {error.message ==="Firebase: Error (auth/network-request-failed)."
          ? toast.error("Merci de Vous Connecter à Réseau Internet") 
          : toast.error("Mot de passe ou Email incorrect")
        }
            


        }
        finally {
            setLoader(false)
        }
    }
    return (
        <div>
            <div className='bg-linear-to-r from-teal-200 to-teal-600 lg:px-15  lg:py-55 pb-55 pt-25  flex justify-center'>
                <div className=' shadow bg-linear-to-r from-teal-400 to-teal-100 w-90 h-118 lg:w-118 lg:h-122 rounded-2xl py-7 px-15 '>
                    {/*message de bienvenue */}
                    <div className=' text-center'>
                        <i className="bi bi-box-arrow-in-right text-6xl text-teal-700 "></i>
                        <h1 className='text-2xl text-teal-700 font-bold capitalize mt-2 '>  acceder à votre plateforme</h1>
                    </div>

                    {/*formulaire */}
                    <form onSubmit={formSubmit} className='flex flex-col items-center justify-center mt-2'>

                        {/*Nom */}
                        <fieldset className="fieldset mb-">
                            <legend className="fieldset-legend text-[14px] text-teal-600 font-bold ">Mail</legend>
                            <input required onChange={(e) => setMail(e.target.value)} type="email" className=" -mt-1 input lg:w-100  w-75 focus:outline-none transition duration-300  focus:border-2 focus:border-teal-500" placeholder="Entrer Votre Mail... " />

                        </fieldset>

                        {/*Mot de passe */}
                        <fieldset className="fieldset ">
                            <legend className="fieldset-legend text-[14px] text-teal-600 font-bold ">Mot de Passe</legend>
                            <div className='flex  items-center '>

                                <input required onChange={(e) => setPassWord(e.target.value)} type={ShowPassWord ? "text" : "password"} className="  -mt-1 input lg:w-100  w-75 focus:outline-none transition duration-300  focus:border-2 focus:border-teal-500" placeholder="Entrer Votre Mot de Passe... " />
                                <button type='button' onClick={() => setShowPassWord(!ShowPassWord)}
                                    className='relative'>
                                    {ShowPassWord ? <i className="bi bi-eye-slash text-[17px] text-teal-500  absolute -bottom-3 right-3"></i>
                                        : <i className="bi bi-eye text-[17px] text-teal-500  absolute -bottom-3 right-3"></i>
                                    }
                                </button>
                            </div>
                        </fieldset>

                        {/*Bouton d'enregistrement */}
                        <button type='submit' disabled={loader} to="/Login" className='px-7 mt-3 text-white btn bg-teal-700  text-[16px]'>
                            {loader ? (<span className="loading loading-dots loading-lg"></span>)
                                : <p>Se Connecter</p>} </button>
                    </form>

                    {/*redirection vers le login */}
                    <div className='flex justify-center mt-5 gap-2' >
                        <p className='text-white font-bold -ms-10'> Pas Encore Membre !  </p><Link to='/' className='hover:text-teal-500 duration-300 transition cursor-pointer text-teal-600 font-bold' type="button">Inscrivez-Vous</Link>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login
