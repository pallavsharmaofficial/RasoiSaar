package in.vickysolutions.rasoisaar;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.*;
import java.nio.charset.StandardCharsets;

/** Shows the bundled demo. All files come from the app itself; it has no internet permission. */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/app.html";
    private static final int PICK = 1, SAVE = 2;
    private WebView web;
    private ValueCallback<Uri[]> picker;
    private String pending;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(15, 61, 51));
        web = new WebView(this);
        root.addView(web);
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 30) root.setOnApplyWindowInsetsListener((v, i) -> {
            Insets s = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(s.left, s.top, s.right, s.bottom);
            return WindowInsets.CONSUMED;
        });
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Bridge(), "RasoiApp");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String p = u.getPath() == null ? "" : u.getPath().substring(1);
                try {
                    return new WebResourceResponse(mime(p), p.endsWith(".woff2") || p.endsWith(".png") ? null : "utf-8", getAssets().open(p));
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, new ByteArrayInputStream(new byte[0]));
                }
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOST.equals(r.getUrl().getHost())) return false;
                view(r.getUrl());
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (picker != null) picker.onReceiveValue(null);
                picker = cb;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), PICK);
                } catch (Exception e) { picker = null; return false; }
                return true;
            }
        });
        if (b == null || web.restoreState(b) == null) web.loadUrl(HOME);
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/json";
    }

    private boolean view(Uri u) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); return true; } catch (Exception e) { return false; }
    }

    private class Bridge {
        @JavascriptInterface public void whatsapp(String phone, String text) {
            runOnUiThread(() -> {
                String t = text == null ? "" : text;
                if (phone != null && phone.matches("91[6-9]\\d{9}") && view(Uri.parse("https://wa.me/" + phone + "?text=" + Uri.encode(t)))) return;
                Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t);
                try { startActivity(new Intent(i).setPackage("com.whatsapp")); }
                catch (Exception e) { startActivity(Intent.createChooser(i, "WhatsApp")); }
            });
        }
        @JavascriptInterface public void shareFile(String name, String text, String type) {
            runOnUiThread(() -> {
                pending = text;
                try { startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(type).putExtra(Intent.EXTRA_TITLE, name), SAVE); }
                catch (Exception e) { pending = null; Toast.makeText(MainActivity.this, "No app on this phone can save files", Toast.LENGTH_LONG).show(); }
            });
        }
    }

    @Override protected void onActivityResult(int rq, int rc, Intent d) {
        Uri u = rc == RESULT_OK && d != null ? d.getData() : null;
        if (rq == PICK && picker != null) { picker.onReceiveValue(u == null ? null : new Uri[]{u}); picker = null; }
        if (rq == SAVE && pending != null) {
            if (u != null) try (OutputStream o = getContentResolver().openOutputStream(u)) {
                o.write(pending.getBytes(StandardCharsets.UTF_8));
                Toast.makeText(this, "File saved", Toast.LENGTH_SHORT).show();
            } catch (Exception e) { Toast.makeText(this, "Could not save the file. Try another folder.", Toast.LENGTH_LONG).show(); }
            pending = null;
        }
    }

    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override public void onBackPressed() { web.evaluateJavascript("window.rasoiBack?rasoiBack():false", v -> { if (!"true".equals(v)) finish(); }); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
