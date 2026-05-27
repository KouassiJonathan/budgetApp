import React from 'react'
import Deconnect from './Deconnect'

function Navbar() {
    return (
        <div>
            <div className=" p-5   shadow-sm">
                <div className='flex item-center justify-between  '>
                    <div className="flex items-center justify-between  px-5 lg:px-115">
                        {/*icone */}
                        <div>
                            <a className="btn btn-ghost lg:text-xl text-[15px] lg:m-0  -ms-9  "><i className="bi bi-coin text-[42px] text-green-700"></i></a>
                        </div>
                        {/*text */}
                        <div className='flex lg:flex-col items-center lg:m-0 -ms-3 '>
                            <h3 className='lg:text-[17px]   font-bold textce'>Mes dépenses</h3>
                            <p className='text-gray-500/60 lg:text-[15px] text-[14px] text-center  '>Garde le contrôle</p>
                        </div>
                        
                    </div>
                    {/*bouton déconnecté */}
                     <Deconnect />
                </div>


            </div>
        </div>
    )
}

export default Navbar
