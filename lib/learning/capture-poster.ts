export async function capturePoster(recording: File): Promise<Blob | null> {
  const url = URL.createObjectURL(recording);
  const video = document.createElement('video');
  video.preload = 'auto';
  video.muted = true;
  try {
    return await new Promise<Blob | null>((resolve) => {
      const timer = window.setTimeout(() => resolve(null), 3500);
      const finish = (poster: Blob | null) => {
        window.clearTimeout(timer);
        resolve(poster);
      };
      video.onerror = () => finish(null);
      video.onloadeddata = () => {
        if (!video.videoWidth || !video.videoHeight) return finish(null);
        const canvas = document.createElement('canvas');
        canvas.width = Math.min(640, video.videoWidth);
        canvas.height = Math.max(1, Math.round(canvas.width * video.videoHeight / video.videoWidth));
        const context = canvas.getContext('2d');
        if (!context) return finish(null);
        try {
          context.drawImage(video, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(finish, 'image/jpeg', 0.8);
        } catch {
          finish(null);
        }
      };
      video.src = url;
    });
  } finally {
    video.onloadeddata = null;
    video.onerror = null;
    URL.revokeObjectURL(url);
  }
}
