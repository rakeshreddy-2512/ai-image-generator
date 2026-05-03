import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { openai } from '../config/openai.js';
import { authMiddleware } from '../middleware/auth.js';
import { db } from '../models/db.js';

const router = Router();

router.post('/generate', authMiddleware, async (req, res) => {
  const { prompt, size = '1024x1024' } = req.body;

  if (!prompt) {
    return res.status(400).json({ message: 'Prompt is required' });
  }

  try {
    const response = await openai.images.generate({
      model: 'gpt-image-1',
      prompt,
      size
    });

    const imageUrl = response.data?.[0]?.url;

    if (!imageUrl) {
      return res.status(500).json({ message: 'Image API returned no image URL' });
    }

    const image = {
      id: uuidv4(),
      prompt,
      size,
      url: imageUrl,
      userId: req.user.id,
      createdAt: new Date().toISOString()
    };

    db.images.unshift(image);
    res.status(201).json(image);
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate image', details: error.message });
  }
});

router.get('/gallery', authMiddleware, (req, res) => {
  const userImages = db.images.filter((image) => image.userId === req.user.id);
  res.json(userImages);
});

export default router;
