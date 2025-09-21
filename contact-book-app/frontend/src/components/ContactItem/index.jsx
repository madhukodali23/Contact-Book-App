import { ContactItemContainer, UserName, UserEmail, UserPhone, DeleteButton} from "./styledComponent";

const ContactItem = (props) => {
    const {contactItem,onDeleteContactDetails} = props
    const {_id, name,email, phone} = contactItem
    const onClickDeleteContact = () => (
        onDeleteContactDetails(_id)
    )
    return (
    <ContactItemContainer>
        <UserName>
            {name}
        </UserName>
        <UserEmail>
           {email}
        </UserEmail>
        <UserPhone>
            {phone}
        </UserPhone>
        <DeleteButton type="button" onClick={onClickDeleteContact}>
            delete
        </DeleteButton>
    </ContactItemContainer>
)
}

export default ContactItem;