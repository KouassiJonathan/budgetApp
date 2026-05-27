import React from 'react'
import Boutton from './BouttonAddExpensive'
import { budgetStore } from '../controllers/store'

function Expensive() {

  //sotre
  const expensiveUser = budgetStore(state => state.expensiveUser)
  const deleteExpensive = budgetStore(state =>state.deleteExpensive)

  return (
    <div className='bg-gray-50 flex flex-col justify-center '>
      {/*Affichage des données */}
      {expensiveUser && expensiveUser.length > 0

        ? expensiveUser.map((items) =>
          <div
            className='bg-white shadow-xl shadow-teal-200 border-t border-teal-200
            w-80 lg:w-150  ms-10 lg:ms-123 px-7 py-4
           mt-5  lg:mt-13 flex items-center justify-between rounded-3xl '
            key={items.id}>

            {/*affichage de la description et de la date */}
            <div>
              <p className='capitalize text-[17px] lg:text-2xl text-black/75 font-bold '>{items.description} </p>
              <p className='text-[14px] lg:text-[16px] '>{new Date(items.date).toLocaleDateString("fr-FR")} </p>
            </div>

            {/*affichage du montant */}
            <div className='flex item-center gap-2'>
              <p className='capitalize text-[16px] text-black/75 font-bold lg:text-[21px] '>
                {items.montant.toLocaleString("fr-FR")} FCFA
              </p>

              {/* du bouton delete*/}
              <button className='cursor-pointer ' onClick={() =>deleteExpensive(items.id)} type="button">
                <i className="bi bi-trash text-red-600 lg:text-[21px] transition duration-300 hover:text-red-400"></i>
              </button>
            </div>


          </div>

          // message pour aucune depense encore ajouter
        ) :
        <div className='flex flex-col text-center text-gray-400 mt-15' >
          <i className="bi bi-coin text-[42px] text-gray-400 bg-gray-100/90 
          ms-37  md:ms-90 lg:ms-210 mb-5 w-22 rounded-2xl text-center"></i>
          <h5 className='font-bold text-[16px] mb-1'>Aucune dépense</h5>
          <p className='text-[12px]'>Appuie sur + pour en ajouter une</p>
        </div>
      }

      <Boutton />
    </div>
  )
}

export default Expensive
