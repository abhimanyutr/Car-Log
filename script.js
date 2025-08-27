
   function saveRecord()
   {
    const Details = {
       name : carname.value,
       price : carprice.value,
       code : carcode.value 
    }
    console.log(Details);
    if(carname.value=="" || carprice.value=="" || carcode.value=="" ){
        alert("Please Fill the Details")
    }
    else{
        if(Details.code in localStorage)
        {
            alert("Already Exist")
        }
        else
        {
             localStorage.setItem(Details.code,JSON.stringify(Details));
             added.innerHTML = `<p class="text-green-600 font-bold text-lg">Data Added Successfully.</p>`;
             setTimeout(()=>added.innerHTML="",2000);
             
        }
        carname.value="";
             carprice.value="";
             carcode.value="";
       
    }

  
   }
function searchCar(code)
   {
    console.log(code);
    
    if(code in localStorage)
    {
        carObj = JSON.parse(localStorage.getItem(`${code}`));
        carCode.value="";
        result.innerHTML=`<div class="max-w-sm p-6 w-full bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    
    <div class="flex justify-center mb-5">  <img src="https://cdn0.iconfinder.com/data/icons/cars-c/512/Car1-1024.png" width="40px">  </div>    <a href="#">
        <h5 class="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white text-center">${carObj.name}</h5>
    </a>
    <p class="mb-3 font-normal text-gray-500 dark:text-gray-400 text-center">Price: <span class="text-green-600">$${carObj.price}</span></p>
    <a href="#" class="text-center inline-flex font-medium  text-blue-600 hover:underline mt-5">Click here to view details.
        <svg class="w-3 h-3 ms-2.5 rtl:rotate-[270deg]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11v4.833A1.166 1.166 0 0 1 13.833 17H2.167A1.167 1.167 0 0 1 1 15.833V4.167A1.166 1.166 0 0 1 2.167 3h4.618m4.447-2H17v5.768M9.111 8.889l7.778-7.778"/>
        </svg>
    </a>
</div>`;
    setTimeout(()=> result.innerHTML="",4000)

    }
    else{
        if(code =="")
        {
            alert("Please Enter the key")
           
        }
        else{
            alert("Invalid Key");
             carCode.value="";
        }
    }
   

   }

    function removeCar(code)
    {
        if(code=="")
        {
            alert("Please Enter the Key")
        }
        else{
            if(code in localStorage)
            {
              localStorage.removeItem(code);
              remove.innerHTML=`<p class="text-red-600 font-bold text-lg">The data Removed.</p>`
              setTimeout(()=>remove.innerHTML=" ",1000)
              carRemove.value="";
            }
            else
            {
                alert("Data not Found");
                carRemove.value="";
            }
           
        }
        
    }
    
function removeAll()
{
    let confirmDelete = confirm("⚠️ Are you sure you want to delete all data?");

    if(confirmDelete)
    {
        localStorage.clear();
        alert("✅ All data has been deleted successfully.")
    }
    else{
        alert(" Deletion canceled.");
    }

}