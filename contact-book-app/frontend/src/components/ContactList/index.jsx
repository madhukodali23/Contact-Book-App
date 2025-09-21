import {ContactListContainter, ContactListHeading} from './styledComponents'
import ContactItem from '../ContactItem'
const ContactList = (props) => {
    const {userContacts, onDeleteContactDetails} = props
    return (
    <ContactListContainter>
    <ContactListHeading>
         Contact List
    </ContactListHeading>
        {
            userContacts.map(eachContact=><ContactItem contactItem={eachContact} onDeleteContactDetails={onDeleteContactDetails} key={eachContact._id}/>)
        }
    </ContactListContainter>
    )
}

export default ContactList;