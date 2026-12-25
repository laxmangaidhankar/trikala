package com.example.trikala;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

public class PedestrianGuardActivity extends AppCompatActivity {

    private View btnAlertRiders, btnIveCrossed, btnSos;
    private View navHome, navStats, navSafety, navSettings;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_pedestrian_guard);

        initViews();
        setupClickListeners();
        setupNavigation();
    }

    private void initViews() {
        btnAlertRiders = findViewById(R.id.btn_alert_riders);
        btnIveCrossed = findViewById(R.id.btn_ive_crossed);
        btnSos = findViewById(R.id.btn_sos);

        navHome = findViewById(R.id.nav_item_home);
        navStats = findViewById(R.id.nav_item_stats);
        navSafety = findViewById(R.id.nav_item_safety);
        navSettings = findViewById(R.id.nav_item_settings);
    }

    private void setupClickListeners() {
        if (btnAlertRiders != null) {
            btnAlertRiders.setOnClickListener(v ->
                Toast.makeText(this, "Broadcasting crossing signal to nearby connected riders...", Toast.LENGTH_SHORT).show()
            );
        }

        if (btnIveCrossed != null) {
            btnIveCrossed.setOnClickListener(v ->
                Toast.makeText(this, "Crossing completed. Safe zone restored.", Toast.LENGTH_SHORT).show()
            );
        }

        if (btnSos != null) {
            btnSos.setOnClickListener(v ->
                Toast.makeText(this, "EMERGENCY SOS: Alerting emergency services & contacts!", Toast.LENGTH_LONG).show()
            );
        }
    }

    private void setupNavigation() {
        if (navHome != null) {
            navHome.setOnClickListener(v -> {
                Intent intent = new Intent(PedestrianGuardActivity.this, HomeActivity.class);
                startActivity(intent);
                finish();
            });
        }

        if (navStats != null) {
            navStats.setOnClickListener(v -> {
                Intent intent = new Intent(PedestrianGuardActivity.this, LiveTrafficActivity.class);
                startActivity(intent);
                finish();
            });
        }
    }
}
