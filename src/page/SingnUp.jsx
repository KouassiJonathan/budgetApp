import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../firebase-config'
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile, validatePassword } from "firebase/auth";
import { toast } from 'react-toastify';

function SingnUp() {
  const [name, setName] = useState("")
  const [passWord, setPassWord] = useState("")
  const [mail, setMail] = useState("")
  const [ShowPassWord, setShowPassWord] = useState(false)
  const [loader, setLoader] = useState(false)
 const navigate = useNavigate()

  //sousmission formulaire
  const formSubmit = async (e) => {
    e.preventDefault()
    try {

      setLoader(true)
      //verification que le mot de passe est sûr
      const status = await validatePassword(auth, passWord);
      if (!status.isValid) {

        //message d'erreur
        toast.error("Mot de passe invalide")
        return;
      }

      // création du compte utilisateur
      const data = await createUserWithEmailAndPassword(auth, mail, passWord)

      //sauvegarde du nom de l'utilisateur
      await updateProfile(auth.currentUser, { displayName: name })

      //eamil de verification pour le compte qui veut être créé
      await sendEmailVerification(auth.currentUser)

      //message de validation
      toast.success("Compte créé avec succès, un message de verification vous à été envoyer dans votre email.")
      navigate("/Login")
    }
    catch (error) {
      toast.error(error.message)
    
    }
    finally {
      setLoader(false)
    }
  }

  return (
    <div>
      <div className='bg-linear-to-r from-teal-200 to-teal-600 px-15 p-30 lg:py-48 flex justify-center'>
        <div className=' shadow bg-linear-to-r from-teal-400 to-teal-100 w-90 h-125 lg:w-118 lg:h-122 rounded-2xl py-7 px-15 '>
          {/*message de bienvenue */}
          <div className=' text-center'>
            <i className="bi bi-door-open text-6xl text-teal-700 "></i>
            <h1 className='text-2xl text-teal-800 font-bold capitalize mt-2 '> Commencer votre inscription</h1>
          </div>

          {/*formulaire */}
          <form onSubmit={formSubmit} className='flex flex-col items-center justify-center mt-2'>

            {/*Nom */}
            <fieldset className="fieldset ">
              <legend className="fieldset-legend text-[14px] text-teal-600 font-bold ">Nom</legend>
              <input required onChange={(e) => setName(e.target.value)} type="text" className=" -mt-1 input lg:w-100  w-75 focus:outline-none transition duration-300  focus:border-2 focus:border-teal-500" placeholder="Entrer le Nom... " />

            </fieldset>

            {/*Mail */}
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
            <button disabled={loader} type='submit' to="/Login" className='px-7 mt-3 text-white btn bg-teal-700  text-[16px]'>
              {loader ? (<span className="loading loading-dots loading-lg"></span>)
                : (<p >S'inscrire</p>)
              }
            </button>
          </form>

          {/*redirection vers le login */}
          <div className='flex justify-center lg:mt-5 mt-2.5 gap-2' >
            <p className='text-white font-bold'> Déjà Membre !  </p><Link to='/Login' className='hover:text-teal-500 duration-300 transition cursor-pointer text-teal-600 font-bold' type="button">Connectez-Vous</Link>
          </div>

        </div>
      </div>
    </div>
  )
}

export default SingnUp
