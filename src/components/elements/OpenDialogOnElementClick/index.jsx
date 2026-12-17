'use client'

// React Imports
import { useState } from 'react'

const OpenDialogOnElementClick = props => {
  // Props
  const {
    element: Element,
    dialog: Dialog,
    elementProps,
    dialogProps,
    refetchData =() => {},
    refetch = () => {},
  } = props;

  // States
  const [open, setOpen] = useState(false)

  // Extract onClick from elementProps
  const { onClick: elementOnClick, ...restElementProps } = elementProps

  // Handle onClick event
  const handleOnClick = e => {
    elementOnClick && elementOnClick(e)
    setOpen(true);

  }

  return (
    <>
      {/* Receive element component as prop and we will pass onclick event which changes state to open */}
      <Element onClick={handleOnClick} {...restElementProps} />
      {/* Receive dialog component as prop and we will pass open and setOpen props to that component */}
      {open && (
        <Dialog
          refetch={refetch}
          open={open}
          setOpen={setOpen}
          {...dialogProps}
          closeAfterTransition={false}
        />
      )}
    </>
  );
}

export default OpenDialogOnElementClick
