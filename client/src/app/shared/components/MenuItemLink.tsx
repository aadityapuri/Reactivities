import { MenuItem } from "@mui/material";
import type { ReactNode } from "react";
import { NavLink } from "react-router";

export default function MenuItemLink({ children, to } : {children: ReactNode, to: string}) {
  return (
    <MenuItem sx={
      {
        fontSize: '1.2rem', 
        textTransform: 'uppercase',
        fontWeight: 'bold',
        '&.active': {
          color: 'yellow'
        }
      }}
      component={NavLink} to={to}
    >
      {children}
    </MenuItem>
  )
}