package ir.fixnova.app;

import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;

public class MainActivity extends BridgeActivity {

    private static final int FIXNOVA_BG_COLOR = Color.parseColor("#121216");

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        boolean isDebuggable = (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        WebView.setWebContentsDebuggingEnabled(isDebuggable);

        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            webView.setBackgroundColor(FIXNOVA_BG_COLOR);
            webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
            webView.setVerticalScrollBarEnabled(false);
            webView.setHorizontalScrollBarEnabled(false);

            WebSettings settings = webView.getSettings();
            settings.setAllowFileAccessFromFileURLs(false);
            settings.setAllowUniversalAccessFromFileURLs(false);
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
            settings.setSupportZoom(false);
            settings.setBuiltInZoomControls(false);
            settings.setDisplayZoomControls(false);

            // Prevent Android's built-in "Webpage not available" or raw HTTP error pages
            // from ever appearing inside the app WebView.
            webView.setWebViewClient(new BridgeWebViewClient(getBridge()) {
                @Override
                public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                    Uri url = request.getUrl();
                    String host = url.getHost();
                    String scheme = url.getScheme();

                    // Allow local Capacitor app origin and fixnova.ir domains inside WebView
                    if (host == null || "localhost".equals(host) || "fixnova.ir".equals(host) || host.endsWith(".fixnova.ir")) {
                        return super.shouldOverrideUrlLoading(view, request);
                    }

                    // Safely hand off external links (WhatsApp, Telegram, tel:, Bale, Eitaa) to system apps/browser
                    if (scheme != null && (scheme.equals("https") || scheme.equals("http") || scheme.equals("tel") || scheme.equals("mailto"))) {
                        try {
                            Intent intent = new Intent(Intent.ACTION_VIEW, url);
                            startActivity(intent);
                        } catch (Exception ignored) {
                            // No handler installed
                        }
                        return true;
                    }

                    return super.shouldOverrideUrlLoading(view, request);
                }

                @Override
                public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                    if (request != null && request.isForMainFrame()) {
                        String fallbackUrl = getBridge().getLocalUrl();
                        if (fallbackUrl != null && !fallbackUrl.isEmpty()) {
                            view.loadUrl(fallbackUrl);
                            return;
                        }
                    }
                    // Swallow subresource errors silently to prevent default error page flash
                }

                @Override
                public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse errorResponse) {
                    if (request != null && request.isForMainFrame() && errorResponse != null && errorResponse.getStatusCode() >= 400) {
                        String fallbackUrl = getBridge().getLocalUrl();
                        if (fallbackUrl != null && !fallbackUrl.isEmpty()) {
                            view.loadUrl(fallbackUrl);
                            return;
                        }
                    }
                    // Swallow subresource HTTP errors silently; app UI manages recovery gracefully
                }
            });
        }
    }
}
