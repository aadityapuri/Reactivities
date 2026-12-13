import { Group } from "@mui/icons-material";
import { AppBar, Box, Container, LinearProgress, MenuItem, MenuList, Toolbar, Typography } from "@mui/material";
import { NavLink } from "react-router";
import MenuItemLink from "../shared/components/MenuItemLink";
import { Observer } from "mobx-react-lite";
import { useStore } from "../../lib/hooks/useStore";

export default function NavBar() {
  const {uiStore} = useStore();
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar 
        position="static" 
        sx={{
          backgroundImage: 'linear-gradient(135deg, #182a73 0%, #218aae  69%, #20a7ac 89%)',
          position: 'relative'
        }}>
        <Container maxWidth='xl'>
          <Toolbar sx={{display: 'flex', justifyContent: 'space-between'}}>
            <MenuList>
              <MenuItem component={NavLink} to='/' sx={{display: 'flex', gap: 2}}>
                <Group fontSize="large" />
                <Typography variant="h4">Reactivities</Typography>
              </MenuItem>
            </MenuList>
            <MenuList sx={{display: 'flex'}}>
              <MenuItemLink to='/activities'>
                Activities
              </MenuItemLink>
              <MenuItemLink to='/createActivity'>
                Create Activity
              </MenuItemLink>
              <MenuItemLink to='/counter'>
                Counter
              </MenuItemLink>
            </MenuList>
            <Box>
              User Menu
            </Box>
          </Toolbar>
        </Container>

        <Observer>
          {() => uiStore.isLoading ? (
            <LinearProgress
              color="secondary"
              sx={{
                position:'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: 4
              }}
            />
          ) : null}
        </Observer>
      </AppBar>
    </Box>
  )
}