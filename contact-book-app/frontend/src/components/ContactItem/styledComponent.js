import styled from 'styled-components'

export const ContactItemContainer = styled.li`
    background-color: #F4F7FC;
    border: 1px solid #DDDDDD;
    list-style-type: none;
    border-radius: 6px;
    padding: 8px;
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    @media screen and (min-width: 768px) 
    {
    gap: 12px;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    }
`
export const UserName = styled.h1`
    font-size: 18px;
    @media screen and (min-with: 768px)
    {
        width: 40%
    };
`

export const UserEmail = styled.p`
    font-size: 16px;
    @media screen and (min-with: 768px)
    {
        width: 30%
    };
`

export const UserPhone = styled.p`
    font-size: 16px;
    @media screen and (min-with:768px)
    {
        width: 30%
    };
`

export const DeleteButton = styled.button`
    font-family: 'Roboto';
    font-size: 16px;
    color: #ffffff;
    background-color: #FF4D4D;
    border: none;
    outline: none;
    cursor: pointer;
    border-radius: 12px;
    padding: 4px;
    width: 60px;
`