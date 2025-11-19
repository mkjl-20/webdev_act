// src/components/avatarbadge.jsx
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';

// avatarbadge shows a user avatar with badge count for notifications
export default function avatarbadge() {
  return (
    <Badge badgeContent={5} color="secondary">
      <Avatar src="https://upload-os-bbs.hoyolab.com/upload/2024/12/09/372688133/1095c57688d4ab16d8698283111d27d6_387179825064499321.png?x-oss-process=image/resize,s_1000/auto-orient,0/interlace,1/format,webp/quality,q_70" />
    </Badge>
  );
}
