import React from 'react'
import BudgetEdit from '../components/BudgetEdit'
import { budgetStore } from '../controllers/store'
import Navbar from '../components/Navbar'
import Expensive from '../components/Expensive'

function Budget() {
    const montantAllExpensive = budgetStore(state => state.montantAllExpensive)
    const montantStay = budgetStore(state => state.montantStay)
    const BudgetUser = budgetStore(state => state.BudgetUser)
    const stay = BudgetUser - montantAllExpensive
    return (
        <div className='bg-gray-50 '>
              <Navbar  />
           <div className='mt-1 flex justify-center py-10'>
             {/*carte du bugdet */}
            <div className=' lg:w-170 w-90 lg:h-63 h-43 bg-white  px-10 rounded-2xl shadow'>
                {/*herder */}
                <div className='flex  pt-5 justify-between items-center '>
                    {/*icon pig + text*/}
                    <div className='flex items-center gap-3 '>
                        <i className="bg-green-200 py-1 rounded-xl px-2  text-xl lg:text-3xl text-green-700 bi bi-piggy-bank"></i>
                        <h5 className='text-[15px] lg:text-[23px] font-bold text-black/75 '>Budget mensuel</h5>
                    </div>
                    {/*montant */}
                    <div className='flex gap-2 items-center' >
                        <p className='text-[15px] lg:text-xl font-bold text-black/80 text-center '>{BudgetUser.toLocaleString("fr-FR")} FCFA</p>


                        <BudgetEdit />
                    </div>

                </div>

                {/* jauge */}
                <div className='bg-gray-200 mt-7 lg:mt-15 h-3 lg:h-4 rounded-xl overflow-hidden'>

                    <div
                        className={`h-full rounded-xl transition-all duration-500
                         ${montantAllExpensive >= BudgetUser
                                ? "bg-red-500"
                                : montantAllExpensive >= BudgetUser * 0.7
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                            }`}
                        style={{
                            width: `${BudgetUser > 0
                                ? Math.min((montantAllExpensive / BudgetUser) * 100, 100)
                                : 0
                                }%`
                        }}
                    ></div>
                </div>

                {/*footer*/}
                <div className='flex items-center justify-between mt-3 lg:mt-11 '>
                    {/*dépense*/}
                    <div className='flex items-center gap-2 '>
                        <i className="text-xl lg:text-3xl bg-red-50 px-2 py-1 rounded-xl text-red-600 bi bi-graph-down-arrow"></i>
                        <div>
                            <p className='text-[13px] lg:text-xl text-gray-400'>Dépenser</p>
                            <p className='font-bold text-black/75 text-[15px] lg:text-[17px]'>{montantAllExpensive.toLocaleString("fr-FR")} FCFA</p>
                        </div>
                    </div>

                    {/*restant*/}
                    <div className='flex items-center gap-2'>
                        <i className="text-xl lg:text-3xl bg-green-50 px-2 py-1 rounded-xl text-green-600 bi bi-journal-bookmark"></i>
                        <div>
                            <p className='text-[13px] text-gray-400 lg:text-xl'>Restant</p>
                            <p className='font-bold text-black/75 text-[15px] lg:text-[17px]'>{stay.toLocaleString("fr-FR")} FCFA</p>
                        </div>
                    </div>
                </div>
            </div>
           </div>
           <Expensive />
        </div>
    )
}

export default Budget
