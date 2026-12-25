package com.example.trikala;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

public class HomeActivity extends AppCompatActivity {

    private View navHome, navStats, navSafety, navSettings;
    private View cardSafeZone, cardLiveTraffic, cardSafetyAlert;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_home);

        initViews();
        setupNavigation();
        setupClickListeners();
    }

    private void initViews() {
        navHome = findViewById(R.id.nav_item_home);
        navStats = findViewById(R.id.nav_item_stats);
        navSafety = findViewById(R.id.nav_item_safety);
        navSettings = findViewById(R.id.nav_item_settings);

        cardSafeZone = findViewById(R.id.card_safe_zone);
        cardLiveTraffic = findViewById(R.id.card_live_traffic);
        cardSafetyAlert = findViewById(R.id.card_safety_alert);
    }

    private void setupNavigation() {
        if (navStats != null) {
            navStats.setOnClickListener(v -> {
                Intent intent = new Intent(HomeActivity.this, LiveTrafficActivity.class);
                startActivity(intent);
            });
        }

        if (navSafety != null) {
            navSafety.setOnClickListener(v -> {
                Intent intent = new Intent(HomeActivity.this, PedestrianGuardActivity.class);
                startActivity(intent);
            });
        }

        if (navSettings != null) {
            navSettings.setOnClickListener(v ->
                Toast.makeText(this, "Settings & Profile", Toast.LENGTH_SHORT).show()
            );
        }
    }

    private void setupClickListeners() {
        if (cardSafeZone != null) {
            cardSafeZone.setOnClickListener(v ->
                Toast.makeText(this, "Safe Zone Active: Keep following traffic rules.", Toast.LENGTH_SHORT).show()
            );
        }

        if (cardLiveTraffic != null) {
            cardLiveTraffic.setOnClickListener(v -> {
                Intent intent = new Intent(HomeActivity.this, LiveTrafficActivity.class);
                startActivity(intent);
            });
        }

        if (cardSafetyAlert != null) {
            cardSafetyAlert.setOnClickListener(v ->
                Toast.makeText(this, "Safety Alert: Heavy traffic near Main Market.", Toast.LENGTH_SHORT).show()
            );
        }
    }
}
