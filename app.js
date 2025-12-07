// ITEM CONTROLLER, UI CONTROLLER, STORAGE CONTROLLER, APP CONTROLLER  


// ITEM CONTROLLER

const itemCtrl = (function(){

    const API_URL = "https://69358b68fa8e704dafbe28a1.mockapi.io/moneytracker/expenses/items";

    // Item Constructor
    const Item = function(id, name, money){
        this.id = id,
        this.name = name,
        this.money = money;
    }

    // Data structure
    const data = {
        items: []
    }

    return {
        getData: function(){
            return data;
        },
        getItem: function(){
            return data.items;
        },
        fetchItems: async function(){
            try {
                const response = await fetch(API_URL);
                const items = await response.json();
                data.items = items;
                return items;
            } catch (error) {
                console.error("Error fetching items:", error);
                return [];
            }
        },
        addItem: async function(name, money){
            try {
                const newItem = {
                    name: name,
                    money: parseInt(money)
                };
                
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newItem)
                });
                
                const addedItem = await response.json();
                data.items.push(addedItem);
                return addedItem;
            } catch (error) {
                console.error("Error adding item:", error);
                return null;
            }
        },
        updateItem: async function(id, name, money){
            try {
                const updatedData = {
                    name: name,
                    money: parseInt(money)
                };
                
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updatedData)
                });
                
                const updatedItem = await response.json();
                const index = data.items.findIndex(item => item.id == id);
                
                if(index !== -1){
                    data.items[index] = updatedItem;
                }
                return updatedItem;
            } catch (error) {
                console.error("Error updating item:", error);
                return null;
            }
        },
        deleteItem: async function(id){
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE'
                });
                
                if(response.ok){
                    const index = data.items.findIndex(item => item.id == id);
                    if(index !== -1){
                        data.items.splice(index, 1);
                    }
                    return true;
                }
                return false;
            } catch (error) {
                console.error("Error deleting item:", error);
                return false;
            }
        },
        clearAllItems: async function(){
            try {
                for(let item of data.items){
                    await fetch(`${API_URL}/${item.id}`, {
                        method: 'DELETE'
                    });
                }
                data.items = [];
                return true;
            } catch (error) {
                console.error("Error clearing items:", error);
                return false;
            }
        }
    }

})();


// UI CONTROLLER

const UICtrl = (function(){

    return {
        populateItemList:function(items){
            
            let html = "";

            items.forEach(function(item){
                
                html += `<li class="collection-item" id=${item.id}>
                            <strong>${item.name}</strong> :
                            <em>${item.money} Rs</em>
                            <a href="#" class="secondary-content edit-item">
                                <i class="fa-solid fa-pencil"></i>
                            </a>
                        </li>`

            });

            document.querySelector("#item-list").innerHTML = html;

        },
        getItemInput: function(){
            return {
                name:document.querySelector("#name").value,
                money:document.querySelector("#money").value
            }
        },
        addItemToList: function(item){
            const html = `<li class="collection-item" id=${item.id}>
                            <strong>${item.name}</strong> :
                            <em>${item.money} Rs</em>
                            <a href="#" class="secondary-content edit-item">
                                <i class="fa-solid fa-pencil"></i>
                            </a>
                        </li>`;
            
            document.querySelector("#item-list").innerHTML += html;
        },
        deleteItemFromList: function(id){
            const li = document.getElementById(id);
            if(li){
                li.remove();
            }
        },
        clearAllList: function(){
            document.querySelector("#item-list").innerHTML = "";
        },
        updateItemInList: function(item){
            const li = document.getElementById(item.id);
            if(li){
                li.innerHTML = `<strong>${item.name}</strong> :
                                <em>${item.money} Rs</em>
                                <a href="#" class="secondary-content edit-item">
                                    <i class="fa-solid fa-pencil"></i>
                                </a>`;
            }
        },
        clearFields: function(){
            document.querySelector("#name").value = "";
            document.querySelector("#money").value = "";
        },
        showEditMode: function(item){
            document.querySelector("#name").value = item.name;
            document.querySelector("#money").value = item.money;
            
            document.querySelector(".add-btn").style.display = "none";
            document.querySelector(".update-btn").style.display = "inline-block";
            document.querySelector(".delete-btn").style.display = "inline-block";
            document.querySelector(".back-btn").style.display = "inline-block";
        },
        showAddMode: function(){
            this.clearFields();
            
            document.querySelector(".add-btn").style.display = "inline-block";
            document.querySelector(".update-btn").style.display = "none";
            document.querySelector(".delete-btn").style.display = "none";
            document.querySelector(".back-btn").style.display = "none";
        },
        updateTotal: function(total){
            document.querySelector(".total").textContent = total;
        },
        getSelectedItemId: function(){
            const selectedItem = document.querySelector(".collection-item.active");
            return selectedItem ? parseInt(selectedItem.id) : null;
        }
    }

})();



// APP CONTROLLER  

const App = (function(){

    let selectedItemId = null;

    const loadEventListeners = function(){

        console.log("All Events");

        document.querySelector(".add-btn").addEventListener("click", itemAddSubmit);
        document.querySelector("#item-list").addEventListener("click", editItem);
        document.querySelector(".update-btn").addEventListener("click", updateItem);
        document.querySelector(".delete-btn").addEventListener("click", deleteItem);
        document.querySelector(".back-btn").addEventListener("click", backToAdd);
        document.querySelector(".clear-btn").addEventListener("click", clearAll);

    }

    const itemAddSubmit = async function(e){
        e.preventDefault();
        
        const input = UICtrl.getItemInput();

        if(input.name === "" || input.money === ""){
            alert("Please fill the fields");
        }else{
            const newItem = await itemCtrl.addItem(input.name, input.money);
            
            if(newItem){
                UICtrl.addItemToList(newItem);
                UICtrl.clearFields();
                updateTotal();
            }
        }

    }

    const editItem = function(e){
        e.preventDefault();
        
        if(e.target.classList.contains("fa-pencil")){
            
            const li = e.target.closest(".collection-item");
            selectedItemId = parseInt(li.id);
            
            const items = itemCtrl.getItem();
            const item = items.find(item => item.id == selectedItemId);
            
            if(item){
                UICtrl.showEditMode(item);
            }
        }
    }

    const updateItem = async function(e){
        e.preventDefault();
        
        const input = UICtrl.getItemInput();
        
        if(input.name === "" || input.money === ""){
            alert("Please fill the fields");
        }else{
            const updatedItem = await itemCtrl.updateItem(selectedItemId, input.name, input.money);
            
            if(updatedItem){
                UICtrl.updateItemInList(updatedItem);
                UICtrl.showAddMode();
                selectedItemId = null;
                updateTotal();
                console.log("Item updated:", updatedItem);
            }
        }
    }

    const deleteItem = async function(e){
        e.preventDefault();
        
        const deleted = await itemCtrl.deleteItem(selectedItemId);
        
        if(deleted){
            UICtrl.deleteItemFromList(selectedItemId);
            UICtrl.showAddMode();
            selectedItemId = null;
            updateTotal();
            console.log("Item deleted with ID:", selectedItemId);
        }
    }

    const clearAll = async function(e){
        e.preventDefault();
        
        if(confirm("Are you sure you want to delete all items?")){
            const cleared = await itemCtrl.clearAllItems();
            
            if(cleared){
                UICtrl.clearAllList();
                UICtrl.showAddMode();
                selectedItemId = null;
                updateTotal();
                console.log("All items cleared");
            }
        }
    }

    const backToAdd = function(e){
        e.preventDefault();
        
        UICtrl.showAddMode();
        selectedItemId = null;
    }

    const updateTotal = function(){
        const items = itemCtrl.getItem();
        const total = items.reduce((sum, item) => sum + item.money, 0);
        UICtrl.updateTotal(total);
    }
    

    return {
      start: async function(){
        console.log("App started");

        // Fetch items from MockAPI
        const items = await itemCtrl.fetchItems();

        console.log(items.length);

        if(items.length > 0){
            UICtrl.populateItemList(items);
            updateTotal();
        }
        
        loadEventListeners();
      }
    }

})();

App.start();




