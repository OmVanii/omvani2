# Bhajans Audio Files

This folder should contain MP3 files for bhajans.

## File Naming Convention:
- Use kebab-case: `om-jai-jagdish-hare.mp3`
- Keep files under 10MB for fast loading
- Recommended format: MP3, 128-192 kbps

## How to Add Audio Files:

1. Convert your audio to MP3 format
2. Name files according to the bhajan title
3. Place files in this directory
4. Update the bhajans data in Supabase with the correct file paths

## Example Files Needed:
- `om-jai-jagdish-hare.mp3`
- `hanuman-chalisa.mp3`
- `shiv-tandav-stotram.mp3`
- `gayatri-mantra.mp3`

## Storage Options:

### Option 1: Local Storage (for development)
Place MP3 files directly in this folder.

### Option 2: Supabase Storage (recommended for production)
1. Go to Supabase Dashboard → Storage
2. Create a bucket named 'bhajans'
3. Upload MP3 files
4. Make bucket public
5. Update audio_url in bhajans table with Supabase URLs

### Option 3: CDN (best for scale)
- Use services like Cloudflare R2, AWS S3, or similar
- Update audio URLs in database

## Current Status:
This folder contains placeholder files. Replace with actual audio files before going live.
