import React from 'react'
import { budgetStore } from '../controllers/store'
import { useState } from 'react'

function BouttonAddExpensive() {
    const montantExpensive = budgetStore(state => state.montantExpensive)
    const [montant, setMontant] = useState(0 || "")
    const [description, setDescription] = useState("")
    const [date, setDate] = useState("")
    const newExpensive = budgetStore(state => state.newExpensive)

    //soumission du formulaire pour modifier le budget
    const submitForm = (e) => {
        e.preventDefault()

        if (montant !== 0 && date !== "" && description !== "") {
            const addExpensive = {
                id: Date.now(),
                description: description,
                montant: montant,
                date: date
            }
            newExpensive(addExpensive)
            montantExpensive(montant)
            setDate("")
            setDescription("")
            setMontant("")
        }

        //fermeture du modal
        document.getElementById('my_modal_4').close()
    }

    return (
        <div className='flex justify-end mt-14 px-10 md:100 lg:ms-150 lg:px-120 bg-gray-50 pb-26 '>
            {/* You can open the modal using document.getElementById('ID').showModal() method */}
            <button className="btn bg-green-700/70 rounded-full py-7 lg:py-10 lg:px-6 " onClick={() => document.getElementById('my_modal_4').showModal()}><i className="text-white text-[26px] lg:text-[33px] bi bi-plus-lg"></i></button>
            <dialog id="my_modal_4" className="modal">
                <div className="modal-box">
                    <form method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                    <h3 className="font-bold text-xl text-black/80">Nouvelle dépense</h3>
                    <form onSubmit={submitForm} >

                        {/* Description */}
                        <div className='mt-5 flex flex-col items-start gap-2'>
                            <h6 className='text-gray-700 font-bold'>Description </h6>
                            <input required value={description} onChange={(e) => setDescription(e.target.value)} type="text" placeholder='Ex : Course du Marché' className='input input-lg w-full bg-gray-100 rounded-2xl' />
                        </div>

                        {/* Montant */}
                        <div className='mt-5 flex flex-col items-start gap-2'>
                            <h6 className='text-gray-700 font-bold '>Montant (fcfa) </h6>
                            <input required value={montant || []} onChange={(e) => setMontant(Number(e.target.value))} placeholder=' 0,00' type="number" className='input input-lg w-full bg-gray-100 rounded-2xl' />
                        </div>
                        {/* Date */}
                        <div className='mt-5 flex flex-col items-start gap-2'>
                            <h6 className='text-gray-700 font-bold'>Date </h6>
                            <input required value={date} onChange={(e) => setDate(e.target.value)} type="date" placeholder='Ex : Course du Marché' className='input input-lg w-full bg-gray-100 rounded-2xl' />
                        </div>

                        {/* button Submit */}
                        <button type="submit" className='mt-5 w-full h-10 text-[17px] rounded-xl text-white btn bg-green-800/80 flex justify-center'>Ajouter la Dépense</button>
                    </form>
                </div>
            </dialog>
        </div>
    )
}

export default BouttonAddExpensive
