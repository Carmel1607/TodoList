const input=document.querySelector("input[type='text']")
const button=document.querySelector('button')
const taskList=document.querySelector('.taskList')
console.log(taskList)

//creation de task-item

function manageTask(valeur){
    const task_item=document.createElement('div')
        task_item.classList.add('task-item')
        task_item.innerHTML=` <div class="task">               
                        <span class="material-symbols-outlined unchecked" style="cursor:pointer">radio_button_unchecked</span>
                        <Label for="radio"><p class="valeur">
                        ${valeur}
                        </p></Label>
                    </div>
                    <span class="material-symbols-outlined bouton">close</span>
                </div>`
        
        taskList.append(task_item)

        
        const bouton=task_item.querySelector('.bouton')
        bouton.addEventListener('click',supprimer)
        
        console.log(bouton)
        function supprimer(){
            task_item.remove()
            }

            
        const unchecked=task_item.querySelector('.unchecked')
        unchecked.addEventListener('click',toggleChecked)

        const pValeur=task_item.querySelector('.valeur')
        function toggleChecked(){
            if (unchecked.innerHTML===`radio_button_unchecked`) {
                unchecked.innerHTML=`radio_button_checked`
                pValeur.classList.add('barrer')

            }else if(unchecked.innerHTML===`radio_button_checked`){
             unchecked.innerHTML=`radio_button_unchecked`
             pValeur.classList.remove('barrer')
            }
   
        }       
}



button.addEventListener('click', cliquer)

function cliquer(){
    const entree=input.value.trim()
    if (entree==='') {
        console.log('Veuillez entrer une task valide') 
        return
    }
    manageTask(entree)
    input.value=''
    
}

async function randomTask(){
    try {
        
           url=await fetch('https://dummyjson.com/todos/random/5')
           res= await url.json()
           value=res.map((chaque)=>chaque.todo)
           for(val of value){
                manageTask(val)              
           }
       
    } catch (error) {
       console.error(error)
    }

}
randomTask()
/*<div class="task-item">
        <div class="task">               
                <span class="material-symbols-outlined">radio_button_unchecked</span>
                <Label for="radio">Hello</Label>
        </div>
        <span class="material-symbols-outlined bouton">close</span>
  </div>
*/

{/* <span class="material-symbols-outlined">
radio_button_checked
</span> */}
