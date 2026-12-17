'use client'

//Mui Imports
import { styled } from '@mui/material'
import Button from '@mui/material/Button'

const DialogCloseButton = styled(Button)({
  top: 0,
  right: 0,
  color: 'rgb(47 43 61 / 0.4)',
  position: 'absolute',
  boxShadow: '0px 1px 6px rgb(47 43 61 / 0.1)',
  transform: 'translate(9px, -10px)',
  borderRadius: '4px !important',
  backgroundColor: '#FFFFFF !important',
  transition: 'transform 0.25s ease-in-out, box-shadow 0.25s ease-in-out',
  blockSize: 30,
  inlineSize: 30,
  minInlineSize: 0,
  padding: 0,
  '&:hover, &:active': {
    transform: 'translate(7px, -5px) !important'
  },
  '& i, & svg': {
    fontSize: '1.25rem'
  },
  zIndex: 999
})

export default DialogCloseButton
