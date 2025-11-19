// src/components/UserList.jsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';

const users = [
  { name: 'Barbatos', role: 'Anemo Archon', img: 'https://static0.gamerantimages.com/wordpress/wp-content/uploads/2022/09/Character_Venti_Thumb.png' },
  { name: 'Morax', role: 'Geo Archon', img: 'https://cdn.genshin.cc/media/characters/256/Zhongli.png' },
  { name: 'Baal', role: 'Electro Archon', img: 'https://tiermaker.com/images/templates/genshin-impact-waifu-tier-list-version-22-by-stealthless-1320335/13203351635395310.png' },
];

export default function UserList() {
  return (
    <Box sx={{
      bgcolor: '#23263a',
      color: '#e3e7f1',
      borderRadius: 2,
      boxShadow: 3,
      border: '1px solid #2446a6',
      p: 1,
    }}>
      <List>
        {users.map((user, idx) => (
          <ListItem
            key={idx}
            sx={{
              bgcolor: idx % 2 === 0 ? '#181b2b' : '#23263a',
              borderRadius: 2,
              mb: 0.8,
              boxShadow: 1,
              border: '1px solid #2d3048',
              minHeight: 40,
              height: 65,
              py: 0.5,
            }}
          >
            <ListItemAvatar>
              <Avatar src={user.img} sx={{ border: '2px solid #f9c661', width: 44, height: 44 }} />
            </ListItemAvatar>
            <ListItemText
              primary={user.name}
              secondary={`${user.role}`}
              primaryTypographyProps={{
                sx: { color: '#f9c661', fontWeight: 600, fontFamily: 'inherit', fontSize: '1.1rem' }
              }}
              secondaryTypographyProps={{
                sx: { color: '#b4bcc7', fontStyle: 'italic', fontSize: '0.9rem' }
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
