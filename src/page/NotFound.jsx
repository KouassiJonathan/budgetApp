import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div  className="bg-linear-to-r from-teal-200 to-teal-600 lg:px-90 lg:pb-110 lg:pt-50  pb-88 pt-45 flex flex-col justify-center items-center ">
     {/*Message 404 */} 
     <div className="flex flex-col text-center ">
       <h1 className="text-blue-900/90 text-7xl lg:text-9xl text-center font-bold mb-3">404</h1>
      <h2 className="text-blue-900/80 text-xl lg:text-2xl font-bold">Page introuvable</h2>
      <p className="text-blue-900/90 text-[15px] lg:text-xl font-bold">La page que tu cherches n'existe pas.</p>
     </div>

      <Link className="mt-5 btn bg-blue-900/80 text-white border-none text-xl py-5" to="/" >
        Retour à l'accueil
      </Link>
    </div>
  );
}

export default NotFound;