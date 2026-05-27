import { create } from "zustand";
import { persist } from "zustand/middleware";

export const budgetStore = create(
    persist(
        (set) => ({

            //budget initial
            BudgetUser: 1000000,

            //liste des dépenses 
            expensiveUser: [],

            //montant de tous les dépenses
            montantAllExpensive : 0,

            //montant restant
            montantStay : 0,

           

            //ajoute d'une dépense
            newExpensive: (expensive) => set((state) => ({
                expensiveUser: [...state.expensiveUser, expensive],
            })),

            //budget modifié
            newBudget: (montant) => set(() => ({
                BudgetUser: montant,
            })),

            //budget dépensé
            montantExpensive: (expensive) => set((state) => ({
                montantAllExpensive: Number(state.montantAllExpensive) + Number(expensive)
            })),

            //calcul du budget restant
            newMontantStayt: () => set((state) => ({
                montantStay: state.BudgetUser - Number(state.montantAllExpensive)
            })),
            
            //suppression d'une dépense
            deleteExpensive: (id) => set((state) => {
                const oldExpensiveDelete= state.expensiveUser.find((expensive)=>expensive.id === id )
                const montantDelete = oldExpensiveDelete ? oldExpensiveDelete.montant : 0
               return{
                 expensiveUser: state.expensiveUser.filter((expensive)=> expensive.id !== id),
                montantAllExpensive: state.montantAllExpensive - montantDelete
               }
            }),
        }),
        {
            name: "save-budget"
        }
    )

)