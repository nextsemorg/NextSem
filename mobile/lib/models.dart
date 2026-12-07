class MCQOption {
  final String label; // e.g. "A"
  final String text;  // e.g. "Double-click"

  const MCQOption({
    required this.label,
    required this.text,
  });
}

enum UserRole {
  student,
  teacher,
  researcher,
}

extension UserRoleMeta on UserRole {
  String get label {
    switch (this) {
      case UserRole.student:
        return 'Student';
      case UserRole.teacher:
        return 'Teacher';
      case UserRole.researcher:
        return 'Researcher';
    }
  }

  String get subtitle {
    switch (this) {
      case UserRole.student:
        return 'Guided W3Schools-style zero-login tracks & labs';
      case UserRole.teacher:
        return 'Classroom lab guides, syllabus & shareable links';
      case UserRole.researcher:
        return 'CS systems, .NET/C++ architecture & docs';
    }
  }
}

class LearningTrack {
  final String id;
  final String title;
  final String subtitle;
  final String badge;
  final String path;
  final List<UserRole> roles;
  final List<String> keyTopics;
  final List<String> offlineCheatSheet;
  final String? simulatorChapterId;

  const LearningTrack({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.badge,
    required this.path,
    required this.roles,
    required this.keyTopics,
    required this.offlineCheatSheet,
    this.simulatorChapterId,
  });
}

class CachedVisit {
  final String title;
  final String url;
  final String trackId;
  final String visitedAt;

  const CachedVisit({
    required this.title,
    required this.url,
    required this.trackId,
    required this.visitedAt,
  });

  Map<String, dynamic> toJson() => {
        'title': title,
        'url': url,
        'trackId': trackId,
        'visitedAt': visitedAt,
      };

  factory CachedVisit.fromJson(Map<String, dynamic> json) => CachedVisit(
        title: (json['title'] ?? '') as String,
        url: (json['url'] ?? '') as String,
        trackId: (json['trackId'] ?? '') as String,
        visitedAt: (json['visitedAt'] ?? '') as String,
      );
}

class Topic {
  final String label;
  final String path;

  const Topic({
    required this.label,
    required this.path,
  });
}

class CoursePhase {
  final String id;
  final String title;
  final String duration;
  final String color;
  final String bulletColor;
  final String imageUrl;
  final String icon;
  final String path;
  final List<Topic> topics;

  const CoursePhase({
    required this.id,
    required this.title,
    required this.duration,
    required this.color,
    required this.bulletColor,
    required this.imageUrl,
    required this.icon,
    required this.path,
    required this.topics,
  });
}

class DesktopStep {
  final String id;
  final String title;
  final String category; // e.g. "desktop", "start-menu", "taskbar", "file-explorer", "terminal", "recycle-bin", "shortcuts"
  final String action;   // e.g. "click", "double-click", "right-click", "drag", "keyboard", "mcq"
  final String targetElement;
  final String difficulty; // e.g. "beginner", "easy", "medium"
  final String instruction;
  final String hint;
  final String successMsg;
  final int xpReward;
  final int heartPenalty;
  final List<MCQOption>? mcqOptions;
  final String? correctOption;
  final String? shortcut;
  final String? hintImage;

  const DesktopStep({
    required this.id,
    required this.title,
    required this.category,
    required this.action,
    required this.targetElement,
    required this.difficulty,
    required this.instruction,
    required this.hint,
    required this.successMsg,
    required this.xpReward,
    required this.heartPenalty,
    this.mcqOptions,
    this.correctOption,
    this.shortcut,
    this.hintImage,
  });
}

class ChapterLesson {
  final String id;
  final String title;
  final String type; // "terminal" | "mcq"
  final String instruction;
  final String expectedInput;
  final String hint;
  final String successMsg;
  final List<String>? suggestedCommands;
  final List<String>? options;
  final String? correctOption;
  final List<String>? outputs;
  final String? hintImage;

  const ChapterLesson({
    required this.id,
    required this.title,
    required this.type,
    required this.instruction,
    required this.expectedInput,
    required this.hint,
    required this.successMsg,
    this.suggestedCommands,
    this.options,
    this.correctOption,
    this.outputs,
    this.hintImage,
  });
}

class ChapterSimulator {
  final String chapterId;
  final String chapterTitle;
  final String icon;
  final List<ChapterLesson> lessons;

  const ChapterSimulator({
    required this.chapterId,
    required this.chapterTitle,
    required this.icon,
    required this.lessons,
  });
}
