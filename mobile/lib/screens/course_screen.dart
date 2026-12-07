import 'package:flutter/material.dart';
import 'package:nextsem_mobile/data.dart';
import 'package:nextsem_mobile/models.dart';
import 'package:nextsem_mobile/services/ad_service.dart';
import 'package:nextsem_mobile/state.dart';
import 'boot_screen.dart';
import 'login_screen.dart';
import 'track_browser_screen.dart';

class CourseScreen extends StatefulWidget {
  final GamificationState state;

  const CourseScreen({super.key, required this.state});

  @override
  State<CourseScreen> createState() => _CourseScreenState();
}

class _CourseScreenState extends State<CourseScreen> {
  int _navIndex = 0;
  String _searchQuery = '';
  final TextEditingController _searchController = TextEditingController();

  late PageController _pageController;
  int _virtualIndex = 1000;
  late int _activeCardIdx;

  @override
  void initState() {
    super.initState();
    _activeCardIdx = _virtualIndex % coursePhases.length;
    _pageController = PageController(
      initialPage: _virtualIndex,
      viewportFraction: 0.85,
    );
    widget.state.addListener(_onStateChange);
  }

  void _onStateChange() {
    if (mounted) setState(() {});
  }

  @override
  void dispose() {
    widget.state.removeListener(_onStateChange);
    _pageController.dispose();
    _searchController.dispose();
    super.dispose();
  }

  void _openLogin() {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (context) => LoginScreen(state: widget.state),
      ),
    );
  }

  Future<void> _handleLogout() async {
    await widget.state.logout();
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Signed out. Browsing in guest mode.')),
      );
    }
  }

  void _openTrack(LearningTrack track, {String? overrideUrl}) {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (context) => TrackBrowserScreen(
          state: widget.state,
          track: track,
          overrideUrl: overrideUrl,
        ),
      ),
    );
  }

  void _launchChapter(Topic topic) {
    AdService.instance.showInterstitialAd(
      onAdClosed: () {
        if (!mounted) return;
        Navigator.of(context).push(
          MaterialPageRoute(
            builder: (context) => BootScreen(
              state: widget.state,
              chapterId: topic.path,
              chapterTitle: topic.label,
            ),
          ),
        );
      },
    );
  }

  void _showOfflineCheatSheet(LearningTrack track) {
    final theme = Theme.of(context);
    showModalBottomSheet(
      context: context,
      showDragHandle: true,
      builder: (ctx) => Padding(
        padding: const EdgeInsets.fromLTRB(20, 4, 20, 24),
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      color: theme.colorScheme.primary.withValues(alpha: 0.14),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Text(
                      track.badge,
                      style: TextStyle(
                        color: theme.colorScheme.primary,
                        fontWeight: FontWeight.bold,
                        fontSize: 12,
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      track.title,
                      style: theme.textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Text(
                'Offline Quick Reference',
                style: theme.textTheme.labelLarge?.copyWith(
                  color: theme.colorScheme.primary,
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 8),
              ...track.offlineCheatSheet.map(
                (tip) => Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Icon(
                        Icons.check_circle_outline,
                        size: 18,
                        color: theme.colorScheme.primary,
                      ),
                      const SizedBox(width: 10),
                      Expanded(child: Text(tip)),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 16),
              Row(
                children: [
                  Expanded(
                    child: FilledButton.icon(
                      onPressed: () {
                        Navigator.of(ctx).pop();
                        _openTrack(track);
                      },
                      icon: const Icon(Icons.open_in_browser),
                      label: const Text('Open Track'),
                    ),
                  ),
                  if (track.simulatorChapterId != null) ...[
                    const SizedBox(width: 10),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: () {
                          Navigator.of(ctx).pop();
                          Navigator.of(context).push(
                            MaterialPageRoute(
                              builder: (context) => BootScreen(
                                state: widget.state,
                                chapterId: track.simulatorChapterId!,
                                chapterTitle: track.title,
                              ),
                            ),
                          );
                        },
                        icon: const Icon(Icons.terminal),
                        label: const Text('Offline Lab'),
                      ),
                    ),
                  ],
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  void _promptReplenishHearts() {
    final theme = Theme.of(context);
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Replenish Hearts'),
        content: Text(
          'You currently have ${widget.state.hearts}/5 hearts.\n\nView a short sponsor card to refill all 5 hearts and continue offline simulator training.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(ctx).pop(),
            child: const Text('Later'),
          ),
          FilledButton.icon(
            style: FilledButton.styleFrom(
              backgroundColor: theme.colorScheme.primary,
            ),
            icon: const Icon(Icons.bolt),
            label: const Text('Refill (+5)'),
            onPressed: () {
              Navigator.of(ctx).pop();
              AdService.instance.showInterstitialAd(
                onAdClosed: () {
                  widget.state.replenishHearts();
                  if (mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(
                        content: Text('5 Hearts Restored! Keep learning.'),
                      ),
                    );
                  }
                },
              );
            },
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            Container(
              width: 32,
              height: 32,
              decoration: BoxDecoration(
                color: theme.colorScheme.primary,
                borderRadius: BorderRadius.circular(8),
              ),
              child: const Center(
                child: Text(
                  'N',
                  style: TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w900,
                    fontSize: 18,
                  ),
                ),
              ),
            ),
            const SizedBox(width: 10),
            const Expanded(
              child: Text(
                'nextsem.online',
                style: TextStyle(fontWeight: FontWeight.w800, fontSize: 18),
                overflow: TextOverflow.ellipsis,
              ),
            ),
          ],
        ),
        actions: [
          IconButton(
            tooltip: theme.brightness == Brightness.dark
                ? 'Switch to Light theme'
                : 'Switch to Dark theme',
            icon: Icon(
              theme.brightness == Brightness.dark
                  ? Icons.light_mode_outlined
                  : Icons.dark_mode_outlined,
            ),
            onPressed: () => widget.state.toggleTheme(),
          ),
          IconButton(
            tooltip: widget.state.isAuthenticated ? 'Account' : 'Sign In',
            icon: Icon(
              widget.state.isAuthenticated
                  ? Icons.verified_user_outlined
                  : Icons.account_circle_outlined,
              color: widget.state.isAuthenticated
                  ? theme.colorScheme.primary
                  : null,
            ),
            onPressed: () => setState(() => _navIndex = 3),
          ),
        ],
      ),
      body: IndexedStack(
        index: _navIndex,
        children: [
          _buildExploreTab(theme),
          _buildSimulatorsTab(theme),
          _buildSavedTab(theme),
          _buildProfileTab(theme),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _navIndex,
        onDestinationSelected: (index) {
          setState(() => _navIndex = index);
        },
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.explore_outlined),
            selectedIcon: Icon(Icons.explore),
            label: 'Explore',
          ),
          NavigationDestination(
            icon: Icon(Icons.terminal_outlined),
            selectedIcon: Icon(Icons.terminal),
            label: 'Simulators',
          ),
          NavigationDestination(
            icon: Icon(Icons.bookmarks_outlined),
            selectedIcon: Icon(Icons.bookmarks),
            label: 'Saved',
          ),
          NavigationDestination(
            icon: Icon(Icons.person_outline),
            selectedIcon: Icon(Icons.person),
            label: 'Profile',
          ),
        ],
      ),
    );
  }

  Widget _buildExploreTab(ThemeData theme) {
    final role = widget.state.selectedRole;
    final query = _searchQuery.trim().toLowerCase();

    final filteredTracks = learningTracks.where((track) {
      final matchesRole = query.isNotEmpty || track.roles.contains(role);
      if (!matchesRole) return false;
      if (query.isEmpty) return true;
      return track.title.toLowerCase().contains(query) ||
          track.subtitle.toLowerCase().contains(query) ||
          track.badge.toLowerCase().contains(query) ||
          track.keyTopics.any((t) => t.toLowerCase().contains(query));
    }).toList();

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        Text(
          'Zero-Login CS & Full-Stack Tracks',
          style: theme.textTheme.titleLarge?.copyWith(
            fontWeight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 4),
        Text(
          role.subtitle,
          style: theme.textTheme.bodyMedium?.copyWith(
            color: theme.colorScheme.onSurface.withValues(alpha: 0.7),
          ),
        ),
        const SizedBox(height: 14),
        SegmentedButton<UserRole>(
          segments: const [
            ButtonSegment<UserRole>(
              value: UserRole.student,
              label: Text('Student'),
              icon: Icon(Icons.school_outlined),
            ),
            ButtonSegment<UserRole>(
              value: UserRole.teacher,
              label: Text('Teacher'),
              icon: Icon(Icons.cast_for_education_outlined),
            ),
            ButtonSegment<UserRole>(
              value: UserRole.researcher,
              label: Text('Researcher'),
              icon: Icon(Icons.biotech_outlined),
            ),
          ],
          selected: {role},
          onSelectionChanged: (selection) {
            if (selection.isNotEmpty) {
              widget.state.setRole(selection.first);
            }
          },
        ),
        const SizedBox(height: 14),
        TextField(
          controller: _searchController,
          onChanged: (value) => setState(() => _searchQuery = value),
          decoration: InputDecoration(
            hintText: 'Search HTML, CSS, JS, C#, C++, CLI, Git...',
            prefixIcon: const Icon(Icons.search),
            suffixIcon: _searchQuery.isNotEmpty
                ? IconButton(
                    icon: const Icon(Icons.clear),
                    onPressed: () {
                      _searchController.clear();
                      setState(() => _searchQuery = '');
                    },
                  )
                : null,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(14),
            ),
          ),
        ),
        const SizedBox(height: 16),
        if (filteredTracks.isEmpty)
          Card(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                children: [
                  Icon(
                    Icons.search_off,
                    size: 40,
                    color: theme.colorScheme.onSurface.withValues(alpha: 0.5),
                  ),
                  const SizedBox(height: 8),
                  const Text('No tracks match your search.'),
                ],
              ),
            ),
          )
        else
          ...filteredTracks.map((track) => _buildTrackCard(theme, track)),
      ],
    );
  }

  Widget _buildTrackCard(ThemeData theme, LearningTrack track) {
    final isBookmarked = widget.state.bookmarkedTrackIds.contains(track.id);
    final onSurface = theme.colorScheme.onSurface;

    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: () => _openTrack(track),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    constraints: const BoxConstraints(minWidth: 52, minHeight: 36),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 6,
                    ),
                    decoration: BoxDecoration(
                      color: theme.colorScheme.primary.withValues(alpha: 0.14),
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(
                        color: theme.colorScheme.primary.withValues(alpha: 0.4),
                      ),
                    ),
                    child: Center(
                      child: Text(
                        track.badge,
                        style: TextStyle(
                          color: theme.colorScheme.primary,
                          fontWeight: FontWeight.w800,
                          fontSize: 12,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          track.title,
                          style: theme.textTheme.titleMedium?.copyWith(
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                        Text(
                          'nextsem.online${track.path}',
                          style: theme.textTheme.bodySmall?.copyWith(
                            color: theme.colorScheme.primary,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    tooltip: isBookmarked ? 'Remove bookmark' : 'Save offline',
                    icon: Icon(
                      isBookmarked ? Icons.bookmark : Icons.bookmark_border,
                      color: isBookmarked ? theme.colorScheme.primary : null,
                    ),
                    onPressed: () => widget.state.toggleBookmark(track.id),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Text(
                track.subtitle,
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: onSurface.withValues(alpha: 0.78),
                ),
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  FilledButton.icon(
                    onPressed: () => _openTrack(track),
                    icon: const Icon(Icons.menu_book_outlined, size: 18),
                    label: const Text('Browse Track'),
                  ),
                  OutlinedButton.icon(
                    onPressed: () => _showOfflineCheatSheet(track),
                    icon: const Icon(Icons.offline_pin_outlined, size: 18),
                    label: const Text('Offline Notes'),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSimulatorsTab(ThemeData theme) {
    final activePhase = coursePhases[_activeCardIdx];
    final onSurface = theme.colorScheme.onSurface;

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 10, 16, 6),
          child: Row(
            children: [
              Expanded(
                child: Text(
                  'Offline Training Simulators',
                  style: theme.textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
              _buildStatChip(theme, Icons.vpn_key_outlined,
                  '${widget.state.completedLevels.length}'),
              const SizedBox(width: 6),
              _buildStatChip(
                  theme, Icons.monetization_on_outlined, '${widget.state.points}'),
              const SizedBox(width: 6),
              InkWell(
                borderRadius: BorderRadius.circular(10),
                onTap: _promptReplenishHearts,
                child: _buildStatChip(
                    theme, Icons.favorite_outline, '${widget.state.hearts}'),
              ),
            ],
          ),
        ),
        Expanded(
          child: PageView.builder(
            controller: _pageController,
            onPageChanged: (index) {
              setState(() {
                _virtualIndex = index;
                _activeCardIdx = index % coursePhases.length;
              });
            },
            itemBuilder: (context, index) {
              final phase = coursePhases[index % coursePhases.length];
              final isActive =
                  (index % coursePhases.length) == _activeCardIdx;

              return AnimatedScale(
                scale: isActive ? 1.0 : 0.94,
                duration: const Duration(milliseconds: 200),
                child: Card(
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(16),
                    side: BorderSide(
                      color: isActive
                          ? theme.colorScheme.primary
                          : onSurface.withValues(alpha: 0.12),
                      width: isActive ? 2 : 1,
                    ),
                  ),
                  child: Padding(
                    padding: const EdgeInsets.all(18),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Row(
                          children: [
                            Container(
                              width: 44,
                              height: 44,
                              decoration: BoxDecoration(
                                color: theme.colorScheme.primary
                                    .withValues(alpha: 0.14),
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Center(
                                child: Text(
                                  phase.icon,
                                  style: TextStyle(
                                    fontSize: 20,
                                    fontWeight: FontWeight.bold,
                                    color: theme.colorScheme.primary,
                                  ),
                                ),
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    phase.title,
                                    style: theme.textTheme.titleMedium?.copyWith(
                                      fontWeight: FontWeight.w800,
                                    ),
                                  ),
                                  Text(
                                    phase.duration,
                                    style: theme.textTheme.bodySmall?.copyWith(
                                      color: onSurface.withValues(alpha: 0.6),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                        const Divider(height: 24),
                        Expanded(
                          child: ListView.builder(
                            itemCount: phase.topics.length,
                            itemBuilder: (context, topicIndex) {
                              final topic = phase.topics[topicIndex];
                              final isCompleted = widget.state.completedLevels
                                  .contains(topic.path);
                              return ListTile(
                                dense: true,
                                contentPadding: EdgeInsets.zero,
                                leading: Icon(
                                  isCompleted
                                      ? Icons.check_circle
                                      : Icons.radio_button_unchecked,
                                  color: isCompleted
                                      ? theme.colorScheme.primary
                                      : onSurface.withValues(alpha: 0.4),
                                  size: 20,
                                ),
                                title: Text(
                                  topic.label,
                                  style: TextStyle(
                                    decoration: isCompleted
                                        ? TextDecoration.lineThrough
                                        : null,
                                  ),
                                ),
                                onTap: () => _launchChapter(topic),
                              );
                            },
                          ),
                        ),
                        const SizedBox(height: 8),
                        FilledButton(
                          onPressed: () => _launchChapter(phase.topics.first),
                          style: FilledButton.styleFrom(
                            minimumSize: const Size.fromHeight(48),
                          ),
                          child: const Text(
                            'START MODULE',
                            style: TextStyle(fontWeight: FontWeight.bold),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              );
            },
          ),
        ),
        Container(
          padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 16),
          decoration: BoxDecoration(
            color: theme.colorScheme.surface,
            border: Border(
              top: BorderSide(color: onSurface.withValues(alpha: 0.1)),
            ),
          ),
          child: Column(
            children: [
              Text(
                '${activePhase.title} CHECKPOINTS',
                style: theme.textTheme.labelSmall?.copyWith(
                  fontWeight: FontWeight.bold,
                  letterSpacing: 0.8,
                ),
              ),
              const SizedBox(height: 10),
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: List.generate(activePhase.topics.length, (topicIdx) {
                    final topic = activePhase.topics[topicIdx];
                    final isCompleted =
                        widget.state.completedLevels.contains(topic.path);
                    final isActive = !isCompleted &&
                        (topicIdx == 0 ||
                            widget.state.completedLevels
                                .contains(activePhase.topics[topicIdx - 1].path));

                    return Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 4),
                      child: InkWell(
                        onTap: (isCompleted || isActive)
                            ? () => _launchChapter(topic)
                            : null,
                        borderRadius: BorderRadius.circular(22),
                        child: Container(
                          width: 44,
                          height: 44,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            color: isCompleted
                                ? theme.colorScheme.primary
                                    .withValues(alpha: 0.2)
                                : Colors.transparent,
                            border: Border.all(
                              color: (isCompleted || isActive)
                                  ? theme.colorScheme.primary
                                  : onSurface.withValues(alpha: 0.2),
                              width: 2,
                            ),
                          ),
                          child: Center(
                            child: isCompleted
                                ? Icon(
                                    Icons.check,
                                    color: theme.colorScheme.primary,
                                    size: 18,
                                  )
                                : Text(
                                    '${topicIdx + 1}',
                                    style: TextStyle(
                                      fontWeight: FontWeight.bold,
                                      color: isActive
                                          ? theme.colorScheme.primary
                                          : onSurface.withValues(alpha: 0.5),
                                    ),
                                  ),
                          ),
                        ),
                      ),
                    );
                  }),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildStatChip(ThemeData theme, IconData icon, String value) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: theme.colorScheme.surface,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(
          color: theme.colorScheme.onSurface.withValues(alpha: 0.12),
        ),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 15, color: theme.colorScheme.primary),
          const SizedBox(width: 4),
          Text(
            value,
            style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold),
          ),
        ],
      ),
    );
  }

  Widget _buildSavedTab(ThemeData theme) {
    final bookmarkedTracks = learningTracks
        .where((t) => widget.state.bookmarkedTrackIds.contains(t.id))
        .toList();
    final recentVisits = widget.state.recentVisits;

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        Text(
          'Saved & Offline-Ready',
          style: theme.textTheme.titleLarge?.copyWith(
            fontWeight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 4),
        Text(
          'Bookmarked tracks and recently cached pages open faster and remain readable offline.',
          style: theme.textTheme.bodyMedium?.copyWith(
            color: theme.colorScheme.onSurface.withValues(alpha: 0.7),
          ),
        ),
        const SizedBox(height: 16),
        Text(
          'Bookmarked Tracks (${bookmarkedTracks.length})',
          style: theme.textTheme.titleSmall?.copyWith(
            fontWeight: FontWeight.bold,
            color: theme.colorScheme.primary,
          ),
        ),
        const SizedBox(height: 8),
        if (bookmarkedTracks.isEmpty)
          const Card(
            child: Padding(
              padding: EdgeInsets.all(16),
              child: Text('No bookmarks yet. Tap the bookmark icon on any track.'),
            ),
          )
        else
          ...bookmarkedTracks.map((t) => _buildTrackCard(theme, t)),
        const SizedBox(height: 16),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'Recently Visited (${recentVisits.length})',
              style: theme.textTheme.titleSmall?.copyWith(
                fontWeight: FontWeight.bold,
                color: theme.colorScheme.primary,
              ),
            ),
            if (recentVisits.isNotEmpty)
              TextButton(
                onPressed: () => widget.state.clearOfflineHistory(),
                child: const Text('Clear'),
              ),
          ],
        ),
        if (recentVisits.isEmpty)
          const Card(
            child: Padding(
              padding: EdgeInsets.all(16),
              child: Text('Pages you open in the track browser appear here for quick re-entry.'),
            ),
          )
        else
          ...recentVisits.map((visit) {
            final matchingTrack = learningTracks.firstWhere(
              (t) => t.id == visit.trackId,
              orElse: () => learningTracks.first,
            );
            return Card(
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                leading: Icon(
                  Icons.history,
                  color: theme.colorScheme.primary,
                ),
                title: Text(
                  visit.title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
                subtitle: Text(
                  visit.url.replaceFirst('https://', ''),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => _openTrack(matchingTrack, overrideUrl: visit.url),
              ),
            );
          }),
      ],
    );
  }

  Widget _buildProfileTab(ThemeData theme) {
    final isAuth = widget.state.isAuthenticated;

    return ListView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              children: [
                CircleAvatar(
                  radius: 26,
                  backgroundColor:
                      theme.colorScheme.primary.withValues(alpha: 0.18),
                  child: Icon(
                    isAuth ? Icons.person : Icons.person_outline,
                    color: theme.colorScheme.primary,
                  ),
                ),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        isAuth && widget.state.displayName.isNotEmpty
                            ? widget.state.displayName
                            : 'Guest Learner',
                        style: theme.textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      Text(
                        isAuth && widget.state.email.isNotEmpty
                            ? widget.state.email
                            : 'Zero-login mode active',
                        style: theme.textTheme.bodySmall?.copyWith(
                          color: theme.colorScheme.onSurface
                              .withValues(alpha: 0.65),
                        ),
                      ),
                    ],
                  ),
                ),
                if (isAuth)
                  OutlinedButton(
                    onPressed: _handleLogout,
                    child: const Text('Sign Out'),
                  )
                else
                  FilledButton(
                    onPressed: _openLogin,
                    child: const Text('Sign In'),
                  ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        Text(
          'Appearance',
          style: theme.textTheme.titleSmall?.copyWith(
            fontWeight: FontWeight.bold,
            color: theme.colorScheme.primary,
          ),
        ),
        const SizedBox(height: 8),
        SegmentedButton<ThemeMode>(
          segments: const [
            ButtonSegment<ThemeMode>(
              value: ThemeMode.dark,
              label: Text('Dark'),
              icon: Icon(Icons.dark_mode_outlined),
            ),
            ButtonSegment<ThemeMode>(
              value: ThemeMode.light,
              label: Text('Light'),
              icon: Icon(Icons.light_mode_outlined),
            ),
            ButtonSegment<ThemeMode>(
              value: ThemeMode.system,
              label: Text('System'),
              icon: Icon(Icons.brightness_auto_outlined),
            ),
          ],
          selected: {widget.state.themeMode},
          onSelectionChanged: (selection) {
            if (selection.isNotEmpty) {
              widget.state.setThemeMode(selection.first);
            }
          },
        ),
        const SizedBox(height: 20),
        Text(
          'Learning Stats',
          style: theme.textTheme.titleSmall?.copyWith(
            fontWeight: FontWeight.bold,
            color: theme.colorScheme.primary,
          ),
        ),
        const SizedBox(height: 8),
        Card(
          child: Column(
            children: [
              ListTile(
                leading: const Icon(Icons.check_circle_outline),
                title: const Text('Completed Simulator Levels'),
                trailing: Text(
                  '${widget.state.completedLevels.length}',
                  style: const TextStyle(fontWeight: FontWeight.bold),
                ),
              ),
              const Divider(height: 1),
              ListTile(
                leading: const Icon(Icons.bolt_outlined),
                title: const Text('XP Points'),
                trailing: Text(
                  '${widget.state.points}',
                  style: const TextStyle(fontWeight: FontWeight.bold),
                ),
              ),
              const Divider(height: 1),
              ListTile(
                leading: const Icon(Icons.favorite_outline),
                title: const Text('Simulator Hearts'),
                trailing: TextButton(
                  onPressed: _promptReplenishHearts,
                  child: Text('${widget.state.hearts}/5 (Refill)'),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
