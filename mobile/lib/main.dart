import 'package:flutter/material.dart';
import 'package:nextsem_mobile/services/ad_service.dart';
import 'package:nextsem_mobile/screens/course_screen.dart';
import 'package:nextsem_mobile/state.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // Initialize Google Mobile Ads SDK & preload all units
  await AdService.instance.initialize();

  final state = GamificationState();
  await state.loadFromPrefs();

  runApp(MyApp(state: state));
}

class MyApp extends StatefulWidget {
  final GamificationState state;

  const MyApp({super.key, required this.state});

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> with WidgetsBindingObserver {
  static const Color _emerald = Color(0xFF04AA6D);
  static const Color _darkBg = Color(0xFF17181C);
  static const Color _darkSurface = Color(0xFF1F2128);
  static const Color _lightBg = Color(0xFFF8FAFC);

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    widget.state.addListener(_onStateChanged);
    WidgetsBinding.instance.addPostFrameCallback((_) {
      AdService.instance.showAppOpenAdIfAvailable();
    });
  }

  void _onStateChanged() {
    if (mounted) {
      setState(() {});
    }
  }

  @override
  void dispose() {
    widget.state.removeListener(_onStateChanged);
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed) {
      AdService.instance.showAppOpenAdIfAvailable();
    }
  }

  @override
  Widget build(BuildContext context) {
    final lightScheme = ColorScheme.fromSeed(
      seedColor: _emerald,
      brightness: Brightness.light,
      primary: _emerald,
      onPrimary: Colors.white,
      surface: Colors.white,
      onSurface: const Color(0xFF0F172A),
    );

    final darkScheme = ColorScheme.fromSeed(
      seedColor: _emerald,
      brightness: Brightness.dark,
      primary: _emerald,
      onPrimary: Colors.white,
      surface: _darkSurface,
      onSurface: Colors.white,
    );

    return MaterialApp(
      title: 'Nextsem Academy',
      debugShowCheckedModeBanner: false,
      themeMode: widget.state.themeMode,
      theme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.light,
        colorScheme: lightScheme,
        scaffoldBackgroundColor: _lightBg,
        appBarTheme: const AppBarTheme(
          backgroundColor: Colors.white,
          foregroundColor: Color(0xFF0F172A),
          elevation: 0,
          scrolledUnderElevation: 1,
        ),
        cardTheme: CardThemeData(
          color: Colors.white,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: const BorderSide(color: Color(0xFFE2E8F0)),
          ),
        ),
      ),
      darkTheme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        colorScheme: darkScheme,
        scaffoldBackgroundColor: _darkBg,
        appBarTheme: const AppBarTheme(
          backgroundColor: _darkBg,
          foregroundColor: Colors.white,
          elevation: 0,
          scrolledUnderElevation: 1,
        ),
        cardTheme: CardThemeData(
          color: _darkSurface,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: const BorderSide(color: Color(0xFF2D313B)),
          ),
        ),
      ),
      home: CourseScreen(state: widget.state),
    );
  }
}
