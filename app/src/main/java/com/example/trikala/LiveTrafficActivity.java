package com.example.trikala;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

public class LiveTrafficActivity extends AppCompatActivity {

    private View btnStartCrossing, btnVoiceAlerts, btnReportHazard, btnSos;
    private View navHome, navStats, navSafety, navSettings;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_live_traffic);

        initViews();
        setupClickListeners();
        setupNavigation();
    }

    private void initViews() {
        btnStartCrossing = findViewById(R.id.btn_start_crossing);
        btnVoiceAlerts = findViewById(R.id.btn_voice_alerts);
        btnReportHazard = findViewById(R.id.btn_report_hazard);
        btnSos = findViewById(R.id.btn_sos);

        navHome = findViewById(R.id.nav_item_home);
        navStats = findViewById(R.id.nav_item_stats);
        navSafety = findViewById(R.id.nav_item_safety);
        navSettings = findViewById(R.id.nav_item_settings);
    }

    private void setupClickListeners() {
        if (btnStartCrossing != null) {
            btnStartCrossing.setOnClickListener(v -> {
                Intent intent = new Intent(LiveTrafficActivity.this, PedestrianGuardActivity.class);
                startActivity(intent);
            });
        }

        if (btnVoiceAlerts != null) {
            btnVoiceAlerts.setOnClickListener(v ->
                Toast.makeText(this, "Voice & Audio Alert Warnings Enabled.", Toast.LENGTH_SHORT).show()
            );
        }

        if (btnReportHazard != null) {
            btnReportHazard.setOnClickListener(v ->
                Toast.makeText(this, "Reporting road hazard to Trikala Safety Network...", Toast.LENGTH_SHORT).show()
            );
        }

        if (btnSos != null) {
            btnSos.setOnClickListener(v ->
                Toast.makeText(this, "EMERGENCY SOS Triggered!", Toast.LENGTH_LONG).show()
            );
        }
    }

    private void setupNavigation() {
        if (navHome != null) {
            navHome.setOnClickListener(v -> {
                Intent intent = new Intent(LiveTrafficActivity.this, HomeActivity.class);
                startActivity(intent);
                finish();
            });
        }

        if (navSafety != null) {
            navSafety.setOnClickListener(v -> {
                Intent intent = new Intent(LiveTrafficActivity.this, PedestrianGuardActivity.class);
                startActivity(intent);
                finish();
            });
        }
    }
}
