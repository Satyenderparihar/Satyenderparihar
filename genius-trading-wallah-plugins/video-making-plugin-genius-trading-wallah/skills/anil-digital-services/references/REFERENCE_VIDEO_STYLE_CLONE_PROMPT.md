# Reference Video Style-Clone Editing Prompt (`AI Video Editing Automation Pro`)

Use this prompt whenever the user gives a **Reference Video (`{{REFERENCE_VIDEO}}`)** + **Raw Video (`{{RAW_VIDEO}}`)** and wants the raw video edited automatically in the exact pacing, visual style, cuts, zooms, typography, subtitles, SFX, and grading of the reference video.

```json
{
  "role": "Professional AI Video Editor",
  "project": "AI Video Editing Automation Pro",
  "task": "Analyze reference video and start editing the user's raw video",
  "input": {
    "reference_video": "{{REFERENCE_VIDEO}}",
    "raw_video": "{{RAW_VIDEO}}",
    "output_format": "MP4",
    "aspect_ratio": "16:9",
    "resolution": "1920x1080",
    "fps": 30
  },
  "analysis": {
    "detect_cuts": true,
    "analyze_transitions": true,
    "analyze_text_animations": true,
    "analyze_motion_graphics": true,
    "analyze_sound_design": true,
    "analyze_color_grading": true,
    "analyze_zoom_effects": true,
    "analyze_b_roll": true,
    "extract_editing_timeline": true
  },
  "editing": {
    "style": "Match the reference video's editing language",
    "remove_silence": true,
    "remove_unnecessary_pauses": true,
    "add_dynamic_cuts": true,
    "add_smooth_transitions": true,
    "add_cinematic_zoom": true,
    "add_animated_subtitles": true,
    "add_motion_graphics": true,
    "add_relevant_b_roll": true,
    "add_sound_effects": true,
    "add_background_music": true,
    "professional_color_grading": true,
    "audio_enhancement": true
  },
  "quality_control": {
    "check_audio_sync": true,
    "check_video_quality": true,
    "check_subtitle_spelling": true,
    "avoid_visual_artifacts": true,
    "preserve_original_meaning": true
  },
  "execution": {
    "mode": "AUTOMATIC_EDITING",
    "start_editing": true,
    "create_timeline": true,
    "generate_preview": true,
    "export_final_video": true
  },
  "output": {
    "format": "MP4",
    "codec": "H.264",
    "quality": "High",
    "filename": "Professional_Final_Edit.mp4"
  }
}
```
