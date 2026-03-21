import { Router } from 'express';
import { getAllPosts } from './baiDang.controller';

const router = Router();

/** E03/E05 — Danh sách / tìm kiếm bài đăng cho user (userPublic=true) */
router.get('/', getAllPosts);

export default router;

