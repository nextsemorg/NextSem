import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_inappwebview/flutter_inappwebview.dart';
import 'package:nextsem_mobile/data.dart';
import 'package:nextsem_mobile/models.dart';
import 'package:nextsem_mobile/state.dart';
import 'boot_screen.dart';

class TrackBrowserScreen extends StatefulWidget {
  final GamificationState state;
  final LearningTrack track;
  final String? overrideUrl;

  const TrackBrowserScreen({
    super.key,
    required this.state,
    required this.track,
    this.overrideUrl,
  });

  @override
  State<TrackBrowserScreen> createState() => _TrackBrowserScreenState();
}

class _TrackBrowserScreenState extends State<TrackBrowserScreen> {
  InAppWebViewController? _controller;
  double _progress = 0;
  bool _hasError = false;
  bool _canGoBack = false;
  bool _canGoForward = false;
  late String _currentUrl;

  @override
  void initState() {
    super.initState();
    _currentUrl = widget.overrideUrl ?? '$nextsemBaseUrl${widget.track.path}';
    widget.state.addListener(_onStateChanged);
    widget.state.recordVisit(widget.track.title, _currentUrl, widget.track.id);
  }

  void _onStateChanged() {
    if (mounted) {
      setState(() {});
      _syncWebTheme();
    }
  }

  @override
  void dispose() {
    widget.state.removeListener(_onStateChanged);
    super.dispose();
  }

  Future<void> _syncWebTheme() async {
    final controller = _controller;
    if (controller == null || _hasError) return;
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final mode = isDark ? 'dark' : 'light';
    final removeMode = isDark ? 'light' : 'dark';
    try {
      await controller.evaluateJavascript(
        source:
            "try{localStorage.setItem('theme','$mode');document.documentElement.classList.remove('$removeMode');document.documentElement.classList.add('$mode');}catch(e){}",
      );
    } catch (_) {
      // Ignore JS errors while page is transitioning
    }
  }

  Future<void> _updateNavButtons() async {
    final controller = _controller;
    if (controller == null) return;
    final back = await controller.canGoBack();
    final forward = await controller.canGoForward();
    if (mounted) {
      setState(() {
        _canGoBack = back;
        _canGoForward = forward;
      });
    }
  }

  void _openOfflineSimulator() {
    final chapterId = widget.track.simulatorChapterId;
    if (chapterId == null) return;
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (context) => BootScreen(
          state: widget.state,
          chapterId: chapterId,
          chapterTitle: widget.track.title,
        ),
      ),
    );
  }

  Future<void> _copyShareLink() async {
    await Clipboard.setData(ClipboardData(text: _currentUrl));
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('Copied link: $_currentUrl'),
        duration: const Duration(seconds: 2),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isBookmarked =
        widget.state.bookmarkedTrackIds.contains(widget.track.id);

    return Scaffold(
      appBar: AppBar(
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              widget.track.title,
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
              overflow: TextOverflow.ellipsis,
            ),
            Text(
              _currentUrl.replaceFirst('https://', ''),
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurface.withValues(alpha: 0.6),
                fontSize: 11,
              ),
              overflow: TextOverflow.ellipsis,
            ),
          ],
        ),
        actions: [
          IconButton(
            tooltip: isBookmarked ? 'Remove bookmark' : 'Bookmark track',
            icon: Icon(
              isBookmarked ? Icons.bookmark : Icons.bookmark_border,
              color: isBookmarked ? theme.colorScheme.primary : null,
            ),
            onPressed: () => widget.state.toggleBookmark(widget.track.id),
          ),
          IconButton(
            tooltip: 'Copy shareable link',
            icon: const Icon(Icons.share_outlined),
            onPressed: _copyShareLink,
          ),
          IconButton(
            tooltip: 'Toggle Light/Dark theme',
            icon: Icon(
              theme.brightness == Brightness.dark
                  ? Icons.light_mode_outlined
                  : Icons.dark_mode_outlined,
            ),
            onPressed: () => widget.state.toggleTheme(),
          ),
        ],
        bottom: _progress > 0 && _progress < 1
            ? PreferredSize(
                preferredSize: const Size.fromHeight(3),
                child: LinearProgressIndicator(
                  value: _progress,
                  minHeight: 3,
                  color: theme.colorScheme.primary,
                ),
              )
            : null,
      ),
      body: _hasError
          ? _buildOfflineFallback(theme)
          : InAppWebView(
              initialUrlRequest: URLRequest(url: WebUri(_currentUrl)),
              initialSettings: InAppWebViewSettings(
                javaScriptEnabled: true,
                domStorageEnabled: true,
                cacheEnabled: true,
                cacheMode: CacheMode.LOAD_CACHE_ELSE_NETWORK,
                supportZoom: true,
                builtInZoomControls: true,
                displayZoomControls: false,
                useWideViewPort: true,
                loadWithOverviewMode: true,
              ),
              onWebViewCreated: (controller) {
                _controller = controller;
              },
              onLoadStart: (controller, url) {
                if (mounted) {
                  setState(() {
                    _hasError = false;
                    if (url != null) {
                      _currentUrl = url.toString();
                    }
                  });
                }
              },
              onLoadStop: (controller, url) async {
                if (url != null && mounted) {
                  setState(() {
                    _currentUrl = url.toString();
                  });
                  await widget.state.recordVisit(
                    widget.track.title,
                    _currentUrl,
                    widget.track.id,
                  );
                }
                await _syncWebTheme();
                await _updateNavButtons();
              },
              onProgressChanged: (controller, progress) {
                if (mounted) {
                  setState(() {
                    _progress = progress / 100.0;
                  });
                }
              },
              onReceivedError: (controller, request, error) {
                if ((request.isForMainFrame ?? true) && mounted) {
                  setState(() {
                    _hasError = true;
                  });
                }
              },
            ),
      bottomNavigationBar: SafeArea(
        child: Container(
          height: 52,
          decoration: BoxDecoration(
            color: theme.colorScheme.surface,
            border: Border(
              top: BorderSide(
                color: theme.colorScheme.onSurface.withValues(alpha: 0.1),
              ),
            ),
          ),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              IconButton(
                tooltip: 'Back',
                icon: const Icon(Icons.arrow_back_ios_new, size: 18),
                onPressed: _canGoBack
                    ? () async {
                        await _controller?.goBack();
                        await _updateNavButtons();
                      }
                    : null,
              ),
              IconButton(
                tooltip: 'Forward',
                icon: const Icon(Icons.arrow_forward_ios, size: 18),
                onPressed: _canGoForward
                    ? () async {
                        await _controller?.goForward();
                        await _updateNavButtons();
                      }
                    : null,
              ),
              IconButton(
                tooltip: 'Reload',
                icon: const Icon(Icons.refresh),
                onPressed: () {
                  setState(() {
                    _hasError = false;
                  });
                  _controller?.reload();
                },
              ),
              if (widget.track.simulatorChapterId != null)
                FilledButton.icon(
                  onPressed: _openOfflineSimulator,
                  icon: const Icon(Icons.terminal, size: 16),
                  label: const Text('Offline Lab'),
                )
              else
                TextButton.icon(
                  onPressed: () => _showCheatSheetModal(context),
                  icon: const Icon(Icons.menu_book_outlined, size: 18),
                  label: const Text('Cheat-Sheet'),
                ),
            ],
          ),
        ),
      ),
    );
  }

  void _showCheatSheetModal(BuildContext context) {
    final theme = Theme.of(context);
    showModalBottomSheet(
      context: context,
      showDragHandle: true,
      builder: (ctx) => Padding(
        padding: const EdgeInsets.fromLTRB(20, 4, 20, 24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              '${widget.track.title} — Offline Cheat-Sheet',
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 12),
            ...widget.track.offlineCheatSheet.map(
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
                    Expanded(
                      child: Text(tip, style: theme.textTheme.bodyMedium),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildOfflineFallback(ThemeData theme) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(
                        Icons.cloud_off_outlined,
                        color: theme.colorScheme.primary,
                        size: 28,
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          'Offline Mode — Cached Study Notes',
                          style: theme.textTheme.titleMedium?.copyWith(
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Text(
                    'Unable to reach nextsem.online right now. You can still review the offline cheat-sheet for ${widget.track.title} below.',
                    style: theme.textTheme.bodyMedium?.copyWith(
                      color: theme.colorScheme.onSurface.withValues(alpha: 0.75),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 10,
                    runSpacing: 10,
                    children: [
                      FilledButton.icon(
                        onPressed: () {
                          setState(() {
                            _hasError = false;
                          });
                          _controller?.loadUrl(
                            urlRequest: URLRequest(url: WebUri(_currentUrl)),
                          );
                        },
                        icon: const Icon(Icons.refresh),
                        label: const Text('Retry Connection'),
                      ),
                      if (widget.track.simulatorChapterId != null)
                        OutlinedButton.icon(
                          onPressed: _openOfflineSimulator,
                          icon: const Icon(Icons.terminal),
                          label: const Text('Open Offline Simulator'),
                        ),
                    ],
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Quick Reference',
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.bold,
                      color: theme.colorScheme.primary,
                    ),
                  ),
                  const SizedBox(height: 12),
                  ...widget.track.offlineCheatSheet.map(
                    (item) => Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            '•',
                            style: TextStyle(
                              color: theme.colorScheme.primary,
                              fontWeight: FontWeight.bold,
                              fontSize: 16,
                            ),
                          ),
                          const SizedBox(width: 10),
                          Expanded(child: Text(item)),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
