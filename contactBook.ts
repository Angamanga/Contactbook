// Assignment 3, week 1 - Contact Book in TypeScript and Node.js

// Defining the Contact interface
interface Contact {
    id: number;
    name: string;
    email?: string;
    phone?: string;
    tags?: string[];
}

// Variable to hold the list of contacts
let contacts: Contact[] = [];

// Introductory message
function greetUser(): void {
    console.log("*****I am a very handy contact book application!*****");
}
// Function to add a new contact (Function 1)
function addContact(contact: Contact):void {
    contacts.push(contact);
    console.log(`Contact ${contact.name} added.`);
}

// Function to list all contacts in the contact-variable (Function 2)
function listContacts(): void {    
    console.log(`I have ${contacts.length} ${contacts.length === 1 ? 'contact' : 'contacts'} in total:`);
    contacts.forEach(contact => {
        console.log(`* id: ${contact.id}, name: ${contact.name}, email: ${contact.email ?? '-'}, phone: ${contact.phone ?? '-'}, tags: ${contact.tags?.join(', ') ?? '-'}`);
    });
}

// Function to find a contact by name, returns either found contact(s) or undefined (Function 3)
function findContactByName(name: string): Contact[] | undefined {
    console.log(`I'm searching for contacts with name: ${name}...`);
    
    // Searching for contacts with case-insensitive match
    let foundContacts = contacts.filter(contact => contact.name.toLowerCase() === name.toLowerCase());
    
    // Displaying the results
    if (foundContacts.length === 0) {
        console.log("I could not find any contacts.");
        
        return;
    } else {
        console.log(`I found ${foundContacts.length} ${foundContacts.length === 1 ? 'contact' : 'contacts'}:`);
        foundContacts.forEach(contact => {
            console.log(`* id: ${contact.id}, name: ${contact.name}, email: ${contact.email ?? '-'}, phone: ${contact.phone ?? '-'}, tags: ${contact.tags?.join(', ') ?? '-'}`);
        })
        return foundContacts;
    }
}

// Remove a contact by id (Function 4)
function removeContactById(id: number): boolean {

    console.log(`I'm removing contact with id: ${id}...`);
    const initialLength = contacts.length;

    // Filtering out the contact with the specified id
    contacts = contacts.filter(contact => contact.id !== id);

    // Displaying the result
    if (contacts.length < initialLength) {
        console.log(`I removed contact with id: ${id}.`);
        return true;
    } else {
        console.log(`I could not find a contact with id: ${id}.`);
        return false;
    }
}

greetUser();
addContact({ id: 1, name: "Alice", email: "alice@example.com", phone: "1234567890", tags: ["friend", "work"] });
addContact({ id: 2, name: "Jonas", email: "jonas@example.com", phone: "0987654321", tags: ["family"] });
addContact({ id: 3, name: "Maria", email: "maria@example.com", phone: "1122334455", tags: ["work"] });

listContacts();

findContactByName("Jonas");

removeContactById(2);

listContacts();

findContactByName("Jonas");