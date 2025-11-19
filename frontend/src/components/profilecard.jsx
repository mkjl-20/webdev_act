import React from 'react';
import { Card, CardContent, Avatar, Typography, Box, Button, Stack } from '@mui/material';

// Shows a profile card styled with dark background and gold/blue highlights. Includes avatar, name, UID, stats, and action buttons.
const ProfileCard = () => {
  return (
    <Card
      sx={{
        maxWidth: 320,
        bgcolor: 'background.paper',
        color: 'text.primary',
        borderRadius: 3,
        p: 3,
        textAlign: 'center',
      }}
      elevation={10}
    >
      <Avatar
        alt="Adventurer"
        src="https://avatarfiles.alphacoders.com/297/297897.png" // example avatar image
        sx={{ width: 96, height: 96, margin: 'auto', mb: 2, border: '2px solid #1E88E5' }}
      />
      <Typography variant="h5" fontWeight="bold" color="secondary.main" gutterBottom>
       Traveller
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        UID 636754529
      </Typography>

      <Box sx={{ mt: 3 }}>
        <Stack spacing={1}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              bgcolor: 'primary.main',
              color: '#fff',
              px: 2,
              py: 0.7,
              borderRadius: 10,
              fontWeight: 'bold',
              fontSize: 14,
            }}
          >
            <span>Adventure Rank</span>
            <span>60</span>
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              bgcolor: 'secondary.main',
              color: '#000',
              px: 2,
              py: 0.7,
              borderRadius: 10,
              fontWeight: 'bold',
              fontSize: 14,
            }}
          >
            <span>World Level</span>
            <span>9</span>
          </Box>
        </Stack>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, fontStyle: 'italic' }}>
          "The world is full of wonders waiting to be discovered."
        </Typography>
      </Box>

      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 3 }}>
        <Button variant="contained" color="primary" size="small">Like</Button>
        <Button variant="contained" color="secondary" size="small">Comment</Button>
        <Button variant="contained" sx={{ bgcolor: '#64b5f6', color: '#000' }} size="small">
          Share
        </Button>
      </Stack>
    </Card>
  );
};

export default ProfileCard;