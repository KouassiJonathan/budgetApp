import React from 'react'
import { useState } from 'react'
import { budgetStore } from '../controllers/store'

function BudgetEdit() {
    const newBudget = budgetStore(state => state.newBudget)
    const [montant, setMontant] = useState(0)

    //soumission du formulaire pour modifier le budget
    const submitForm = (e) =>{
        e.preventDefault()

        if (montant!==0) {
            newBudget(montant)
        }

        //fermeture du modal
        document.getElementById('my_modal_3').close()
    }
    
    return (
        <div>
            {/* You can open the modal using document.getElementById('ID').showModal() method */}
            <button className="btn   " onClick={() => document.getElementById('my_modal_3').showModal()}> <i className="bi bi-pencil-square py-1 rounded-xl   text-xl text-green-700"></i></button>
            <dialog id="my_modal_3" className="modal">
                <div className="modal-box">
                    <form method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                    <h3 className="font-bold text-xl text-black/80">Modifier le Budget</h3>

                    {/* Champs de modification du bouton */}
                    <form onSubmit={submitForm} >
                        {/* Montant */}
                        <div className='mt-5 flex flex-col items-start gap-2'>
                            <h6 className='text-gray-700 font-bold'>Montant (fcfa) </h6>
                            <input onChange={(e) => setMontant(Number(e.target.value))} required placeholder=' 0,00' type="number" className='input input-lg w-full bg-gray-100 rounded-2xl' />
                        </div>
                        {/* button Submit */}
                        <button
                            required
                            type="submit"
                            className='mt-5 w-full h-10 text-[17px] rounded-xl text-white btn bg-green-800/80 flex justify-center'>Modifier</button>
                    </form>
                </div>
            </dialog>
        </div>
    )
}

export default BudgetEdit
