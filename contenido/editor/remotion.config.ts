import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setCrf(18);
// iCloud Fotos y el iPhone rechazan el video si sale en rango completo (yuvj420p): siempre bt709 y yuv420p.
Config.setColorSpace('bt709');
Config.setPixelFormat('yuv420p');
