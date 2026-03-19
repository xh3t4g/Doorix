import { navigate } from "./navigate";

export function attachEvent() {
    const goHome = document.querySelector('#goHome');
    const goDelivery = document.querySelector('#goDelivery');
    const goContacts = document.querySelector('#goContacts');

    if (goHome) {
        goHome.addEventListener('click', () => navigate('home'))
    }

    if (goDelivery) {
        goDelivery.addEventListener('click', () => navigate('delivery'))
    }

    if (goContacts) {
        goContacts.addEventListener('click', () => navigate('contacts'))
    }
}
