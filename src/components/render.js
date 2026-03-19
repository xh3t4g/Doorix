import { attachEvent } from "./attachEvent";
import { doors } from "./CardIMG";
import { ContactsPage } from "./ContactsPage";
import { DeliveryPage } from "./DeliveryPage";
import { HomePage } from "./HomePage";
import { renderCard } from "./renderCard";
import { state } from "./state";

export function render() {
    const app = document.querySelector('#app')
    app.innerHTML = '';

    if (state.currentPage === 'home') {
        app.innerHTML = HomePage();
        import ('../css/index.css')
        
        renderCard(doors);
        
    }

    if (state.currentPage === 'delivery') {
        app.innerHTML = DeliveryPage();
        import ('../css/delivery.css')
    }

    if (state.currentPage === 'contacts') {
        app.innerHTML = ContactsPage();
        import ('../css/contacts.css')
    }

    attachEvent();    
}
