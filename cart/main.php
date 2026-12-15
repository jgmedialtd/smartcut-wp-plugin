<?php

namespace SmartCut\Cart;

defined('ABSPATH') || exit;

use WC_Cart;
use WC_Order;
use WC_Order_Item_Product;

use function SmartCut\Helpers\isCutlist;

/**
 * Custom exception classes for better error handling
 */
class FileValidationException extends \Exception {};
class FileDownloadException extends \Exception {};
class FileUploadException extends \Exception {};

class CartManager
{
	/**
	 * Field grouping constants
	 * Define the different categories of fields in the system
	 */
	const GROUP_COMMON = 'common';        // Common fields shown in both input and output
	const GROUP_INPUT = 'input_only';     // Fields used only during input/processing
	const GROUP_MACHINING = 'machining';  // Machining-specific fields
	const GROUP_FILES = 'files';          // File-related fields
	const PART_IMAGES = 'part_images';    // File-related fields

	/**
	 * Field type constants
	 * Define the different types of fields and their display/processing behavior
	 */
	const TYPE_PRICE = 'price';  // Fields that represent monetary values
	const TYPE_LINK = 'link';    // Fields that represent clickable links

	/**
	 * File handling constants
	 * Configure file upload constraints and accepted formats
	 */
	const VALID_FILE_EXTENSIONS = ['pdf', 'csv', 'dxf', 'ptx', 'zip', 'jpg', 'jpeg', 'png', 'json'];
	const MAX_FILE_SIZE = 10 * 1024 * 1024;  // 10MB in bytes

	/**
	 * Retry mechanism constants
	 * Configure retry behavior for file operations
	 */
	const MAX_RETRY_ATTEMPTS = 3;
	const RETRY_DELAY = 1;  // Delay between retries in seconds

	/**
	 * Security constants
	 * Define security-related values for form handling
	 */
	const NONCE_ACTION = 'smartcut_add_to_cart';
	const NONCE_FIELD = 'smartcut_nonce';

	/**
	 * Product hidden fields / cart fields definitions
	 */
	private static $fields = [
		'job_id' => [
			'label' => 'Job ID',
			'group' => self::GROUP_COMMON,
			'display_order' => 1
		],
		'order_summary' => [
			'field_type' => 'file',
			'label' => 'Order summary',
			'group' => self::GROUP_COMMON,
			'type' => self::TYPE_LINK,
			'display_order' => 2
		],
		'api_result' => [
			'field_type' => 'file',
			'label' => 'API Result',
			'group' => self::GROUP_COMMON,
			'type' => self::TYPE_LINK,
			'private' => true,
			'display_order' => 3
		],
		'layout_pdf' => [
			'label' => 'Layout PDF',
			'group' => self::GROUP_FILES,
			'display_order' => 4
		],
		'stock_summary' => [
			'label' => 'Stock summary',
			'group' => self::GROUP_COMMON,
			'display_order' => 5
		],
		'total_parts' => [
			'label' => 'Total parts',
			'group' => self::GROUP_COMMON,
			'display_order' => 6
		],

		// 'part_area' => ['label' => 'Part area', 'group' => self::GROUP_COMMON, 'display_order' => 3],
		'dimensions' => ['label' => 'Dimensions', 'group' => self::GROUP_COMMON, 'display_order' => 7],

		// Special fields
		'include_offcuts' => ['label' => 'Include offcuts', 'display_order' => 8],

		// Pricing fields
		'stock_total_price' => [
			'label' => 'Stock price',
			'group' => self::GROUP_COMMON,
			'type' => self::TYPE_PRICE,
			'display_order' => 8
		],
		'banding_price' => [
			'label' => 'Banding price',
			'group' => self::GROUP_COMMON,
			'type' => self::TYPE_PRICE,
			'display_order' => 9
		],
		'finish_price' => [
			'label' => 'Finish price',
			'group' => self::GROUP_COMMON,
			'type' => self::TYPE_PRICE,
			'display_order' => 10
		],
		'hardware_price' => [
			'label' => 'Hardware price',
			'group' => self::GROUP_INPUT,
			'type' => self::TYPE_PRICE,
			'display_order' => 11
		],
		'cut_length_price' => [
			'label' => 'Cut length price',
			'group' => self::GROUP_COMMON,
			'type' => self::TYPE_PRICE,
			'display_order' => 12
		],
		'per_part_price' => [
			'label' => 'Price per part',
			'group' => self::GROUP_COMMON,
			'type' => self::TYPE_PRICE,
			'display_order' => 13
		],
		'cut_to_size_surcharge' => [
			'label' => 'Cut to size surcharge',
			'group' => self::GROUP_COMMON,
			'type' => self::TYPE_PRICE,
			'display_order' => 14
		],

		// Machining fields
		'machining' => [
			'label' => 'Machining',
			'group' => self::GROUP_MACHINING,
			'display_order' => 15
		],
		'machining_price' => [
			'label' => 'Machining price',
			'group' => self::GROUP_MACHINING,
			'type' => self::TYPE_PRICE,
			'display_order' => 16
		],

		// Input only fields
		'total_cut_length' => [
			'label' => 'Cut length',
			'group' => self::GROUP_INPUT
		],
		'total_cuts' => [
			'label' => 'Total cuts',
			'group' => self::GROUP_INPUT
		],
		'part_area' => [
			'label' => 'Part area',
			'group' => self::GROUP_INPUT,
		],
		'custom_price' => [
			'label' => 'Custom price',
			'group' => self::GROUP_INPUT
		],

		// Files
		'files_zip' => [
			'label' => 'Files',
			'group' => self::GROUP_FILES,
			'private' => true
		],

		//Images
		'part_images' => [
			'label' => 'Part images',
			'group' => self::PART_IMAGES,
			'private' => true
		],
	];

	/**
	 * Attach files to cart with improved error handling
	 */
	private static function attachFileToCart(string $jobId, string $url, string $type, array $cartItemData): array
	{
		if (!filter_var($url, FILTER_VALIDATE_URL)) {
			throw new FileValidationException("Invalid URL: $url");
		}

		if (empty($jobId) || !preg_match('/^[a-zA-Z0-9-]+$/', $jobId)) {
			throw new FileValidationException("Invalid job ID");
		}

		$info = pathinfo($url);
		if (empty($info['extension'])) {
			throw new FileValidationException("Unable to obtain file extension");
		}

		$file = self::remoteGetWithRetry($url);

		$responseCode = wp_remote_retrieve_response_code($file);

		if (is_wp_error($file) || $responseCode !== 200) {
			throw new FileDownloadException("Failed to download file from $url, the response code was $responseCode");
		}

		$content = wp_remote_retrieve_body($file);
		if (strlen($content) > self::MAX_FILE_SIZE) {
			throw new FileValidationException(sprintf(
				"File too large: %s MB (max: %s MB)",
				round(strlen($content) / 1048576, 1),
				round(self::MAX_FILE_SIZE / 1048576, 1)
			));
		}

		$filename = sprintf(
			'smartcut-%s-%s-%s.%s',
			sanitize_file_name($jobId),
			$type,
			uniqid(),
			strtolower($info['extension'])
		);

		// Upload the file
		$upload = wp_upload_bits($filename, null, $content);
		if (!empty($upload['error'])) {
			throw new FileUploadException("Upload failed: " . $upload['error']);
		}

		// Create attachment post
		$wp_filetype = wp_check_filetype($filename, null);
		$attachment = array(
			'post_mime_type' => $wp_filetype['type'],
			'post_title' => preg_replace('/\.[^.]+$/', '', $filename),
			'post_content' => '',
			'post_status' => 'private',
			'post_parent' => 0  // We can optionally link this to a post/page if needed
		);

		// Insert the attachment
		$attach_id = wp_insert_attachment($attachment, $upload['file']);

		if (is_wp_error($attach_id)) {
			throw new FileUploadException("Failed to create attachment: " . $attach_id->get_error_message());
		}

		// Generate attachment metadata (especially important for images)
		require_once(ABSPATH . 'wp-admin/includes/image.php');
		$attach_data = wp_generate_attachment_metadata($attach_id, $upload['file']);
		wp_update_attachment_metadata($attach_id, $attach_data);

		$fileKey = self::getFileKey($type, $info['extension']);
		$cartItemData[$fileKey] = $upload['url'];
		// Store the attachment ID for proper management
		$cartItemData[$fileKey . '_attach_id'] = $attach_id;

		// Log successful upload
		error_log(sprintf(
			'SmartCut file uploaded - Job: %s, Type: %s, Path: %s, Attachment ID: %d',
			$jobId,
			$type,
			$upload['file'],
			$attach_id
		));

		return $cartItemData;
	}


	/**
	 * Validate cart with nonce verification
	 */
	public static function validateCart(bool $passed, $productId = null, $quantity = null, $variationId = null)
	{

		$jobId = isset($_POST['smartcut_job_id']) ? sanitize_text_field($_POST['smartcut_job_id']) : '';
		if (!$jobId) return $passed;

		if (!isset($_POST[self::NONCE_FIELD]) || !wp_verify_nonce($_POST[self::NONCE_FIELD], self::NONCE_ACTION)) {
			wc_add_notice('Security check failed.', 'error');
			return false;
		}

		$transientKey = 'smartcut_job_' . md5($jobId);
		$exists = get_transient($transientKey);

		if ($exists) {
			wc_add_notice(__('Cut list already in cart.', 'smartcut'), 'error');
			return false;
		}

		foreach (WC()->cart->get_cart() as $item) {
			if (isset($item['smartcut_job_id']) && $item['smartcut_job_id'] === $jobId) {
				set_transient($transientKey, true, 600);
				wc_add_notice(__('Cut list already in cart.', 'smartcut'), 'error');
				return false;
			}
		}

		$settings = \SmartCut\Settings\getGlobalSettings();
		$minCutToSizePrice = floatval($settings['minimum_cut_to_size_price'] ?? 0.0);

		if ($minCutToSizePrice > 0) {
			// Gate on what this line will actually come to, taking the same
			// branch setCartPrice() does: a non-empty custom price overrides the
			// product price, otherwise WooCommerce charges the product's own
			// price — either way × the quantity being added. The custom price
			// field on its own is 0 whenever the stock leg is priced natively
			// (full_stock / part_area quantity pricing, cut_length), so comparing
			// it directly blocked every such product.
			// (The hidden input is named with underscores — see addHiddenFields.)
			$customPrice = floatval($_POST[self::getFieldKey('custom_price')] ?? 0.0);
			$lineProduct = wc_get_product($variationId ?: $productId);
			$unitPrice = $customPrice > 0
				? $customPrice
				: ($lineProduct ? floatval($lineProduct->get_price()) : 0.0);
			$orderTotal = $unitPrice * floatval($quantity ?? 1);

			if ($orderTotal < $minCutToSizePrice) {
				wc_add_notice(
					sprintf(
						__('A minimum cut-to-size order of %s is required. Your order total is %s.', 'smartcut'),
						wc_price($minCutToSizePrice),
						wc_price($orderTotal)
					),
					'error'
				);
				return false;
			}
		}

		return $passed;
	}

	/**
	 * Optimized cart item data handling with cached settings
	 */
	public static function addCartItemData(array $cartItemData, int $productId): array
	{
		try {
			$jobId = sanitize_text_field($_POST['smartcut_job_id'] ?? '');
			if (!$jobId) {
				return $cartItemData;
			}

			// Verify nonce
			if (!wp_verify_nonce($_POST[self::NONCE_FIELD] ?? '', self::NONCE_ACTION)) {
				return $cartItemData;
			}

			// Add fields from POST data
			foreach (self::getFields(true, $productId) as $key) {
				if (isset($_POST[$key]) && !empty($_POST[$key])) {
					$cartItemData[$key] = sanitize_text_field($_POST[$key]);
				}
			}

			// Handle offcuts
			if (isset($_POST['include_offcuts'])) {
				$cartItemData['include_offcuts'] = sanitize_text_field($_POST['include_offcuts']) === '1'
					? __('Yes', 'smartcut')
					: __('No', 'smartcut');
			}

			// Handle file attachments and order summary PDF
			$cartItemData = self::handleFileAttachments($cartItemData, $jobId);

			// The order summary is generated on the front end and sent as a file upload
			if (isset($_FILES['smartcut_order_summary'])) {
				$uploadedFile = $_FILES['smartcut_order_summary'];

				// Check for upload errors
				if ($uploadedFile['error'] !== UPLOAD_ERR_OK) {
					throw new \Exception('File upload failed: ' . $uploadedFile['error']);
				}

				$zip = new \ZipArchive;
				if (!empty($uploadedFile['tmp_name']) && filesize($uploadedFile['tmp_name']) > 0) {
					$result = $zip->open($uploadedFile['tmp_name']);
					if ($result === TRUE) {
						// Extract the PDF content
						$pdfContent = $zip->getFromName('order-summary.pdf');
						$zip->close();

						if ($pdfContent === false) {
							throw new \Exception('Could not extract order summary PDF from ZIP');
						} else {
							$cartItemData = self::attachBlobToCart($pdfContent, $cartItemData);
						}
					} else {
						throw new \Exception('Could not open ZIP file: ' . self::getZipErrorMessage($result));
					}
				} else {
					throw new \Exception('Uploaded file is empty or invalid');
				}
			}

			// The API result is generated on the front end and sent as a file upload
			$settings = \SmartCut\Settings\getProductSettings($productId);
			if (($settings['store_api_result'] ?? false) && isset($_FILES['smartcut_api_result'])) {
				$uploadedFile = $_FILES['smartcut_api_result'];

				if ($uploadedFile['error'] !== UPLOAD_ERR_OK) {
					throw new \Exception('API result file upload failed: ' . $uploadedFile['error']);
				}

				if (!empty($uploadedFile['tmp_name']) && filesize($uploadedFile['tmp_name']) > 0) {
					$jsonContent = file_get_contents($uploadedFile['tmp_name']);

					json_decode($jsonContent);
					if (json_last_error() !== JSON_ERROR_NONE) {
						throw new \Exception('Invalid JSON in API result file');
					}

					$fileName = 'api-result-' . uniqid() . '.json';
					$upload = wp_upload_bits($fileName, null, $jsonContent);

					if (!$upload || !empty($upload['error'])) {
						throw new \Exception(
							'Failed to upload API result JSON: ' . ($upload['error'] ?? 'Unknown error')
						);
					}

					$attachment = array(
						'post_mime_type' => 'application/json',
						'post_title' => preg_replace('/\.[^.]+$/', '', $fileName),
						'post_content' => '',
						'post_status' => 'private'
					);

					$attach_id = wp_insert_attachment($attachment, $upload['file']);

					if (is_wp_error($attach_id)) {
						throw new \Exception("Failed to create attachment: " . $attach_id->get_error_message());
					}

					require_once(ABSPATH . 'wp-admin/includes/image.php');
					$attach_data = wp_generate_attachment_metadata($attach_id, $upload['file']);
					wp_update_attachment_metadata($attach_id, $attach_data);

					$cartItemData['smartcut_api_result'] = $upload['url'];
					$cartItemData['smartcut_api_result_attach_id'] = $attach_id;
				}
			}

			return $cartItemData;
		} catch (\Exception $e) {
			if ($e instanceof FileValidationException) {
				$errorPrefix = 'File validation issue - ';
			} elseif ($e instanceof FileDownloadException) {
				$errorPrefix = 'File download issue - ';
			} elseif ($e instanceof FileUploadException) {
				$errorPrefix = 'File upload issue - ';
			} else {
				$errorPrefix = '';
			}

			throw new \Exception('Could not add to cart: ' . $errorPrefix . ' ' . $e->getMessage());
		}
	}

	// Helper function to get readable ZIP error messages
	private static function getZipErrorMessage($code)
	{
		$zipErrors = [
			\ZipArchive::ER_EXISTS => 'File already exists',
			\ZipArchive::ER_INCONS => 'Archive is inconsistent',
			\ZipArchive::ER_INVAL => 'Invalid argument',
			\ZipArchive::ER_MEMORY => 'Memory allocation failure',
			\ZipArchive::ER_NOENT => 'No such file',
			\ZipArchive::ER_NOZIP => 'Not a zip archive',
			\ZipArchive::ER_OPEN => 'Can\'t open file',
			\ZipArchive::ER_READ => 'Read error',
			\ZipArchive::ER_SEEK => 'Seek error'
		];

		return isset($zipErrors[$code]) ? $zipErrors[$code] : 'Unknown error';
	}

	/**
	 * Optimized price calculation with caching
	 */
	public static function setCartPrice(WC_Cart $cart): void
	{
		if (is_admin() && !defined('DOING_AJAX')) {
			return;
		}

		foreach ($cart->get_cart() as $cartItem) {
			$product = $cartItem['data'];

			//if a custom price is used - all costs and charges should be included in this price
			if (self::hasCustomPrice($cartItem)) {
				$product->set_price(floatval($cartItem['smartcut_custom_price']));
			}
		}
	}

	/**
	 * Add optimized form fields with proper security
	 */
	public static function addHiddenFields($productId = null)
	{
		$fields = self::getFields(true, $productId, false);
		$output = '';
		foreach ($fields as $value) {

			if (isset($value['field_type']) && $value['field_type'] === 'file') {
				$output .= sprintf(
					'<input type="file" name="%1$s" id="%2$s" hidden>',
					esc_attr($value['key']),
					esc_attr(str_replace('_', '-', $value['key']))
				);
			} else {
				$output .= sprintf(
					'<input type="hidden" name="%1$s" id="%2$s" value="">',
					esc_attr($value['key']),
					esc_attr(str_replace('_', '-', $value['key']))
				);
			}
		}
		echo $output;
	}

	/**
	 * Helper methods for field and file handling
	 */
	private static function getFieldKey(string $key): string
	{
		return SMARTCUT_PREFIX . $key;
	}

	private static function getFileKey(string $type, $fileExtension): string
	{
		return implode('_', ['smartcut', $type, $fileExtension]);
	}

	private static function getFileName(string $key): string
	{
		$cleanKey = str_replace(SMARTCUT_PREFIX, '', $key);
		foreach (self::$fields as $fieldKey => $field) {
			if ($field['group'] === self::GROUP_FILES && $fieldKey === $cleanKey) {
				return $field['label'];
			}
		}
		return ucfirst($cleanKey);
	}

	private static function fileExistsInUrl(string $url): bool
	{
		return (bool) preg_match('/\.(' . implode('|', self::VALID_FILE_EXTENSIONS) . ')$/', $url);
	}

	private static function getLocalFilePath(string $url, array $uploadDir): string
	{
		return str_replace($uploadDir['baseurl'], $uploadDir['basedir'], $url);
	}

	private static function isMachiningEnabled(array $settings): bool
	{
		return isset($settings['enable_machining']) && $settings['enable_machining'] === '1';
	}

	private static function hasCustomPrice(array $cartItem): bool
	{
		return array_key_exists('smartcut_custom_price', $cartItem)
			&& !empty($cartItem['smartcut_custom_price']);
	}

	/**
	 * Get field keys based on context (inputs vs order fields)
	 * @param bool $inputs Whether to get input fields or cart / order fields
	 * @param int|null $productId Product ID for settings
	 * @return array Associative array of field keys
	 */
	public static function getFields(bool $inputs = false, ?string $productId = null, $keysOnly = true): array
	{
		$settings = \SmartCut\Settings\getProductSettings($productId);
		$fields = [];

		foreach (self::$fields as $key => $field) {
			$group = $field['group'] ?? '';

			if (!self::shouldIncludeField($inputs, $group, $key, $settings)) {
				continue;
			}

			if ($keysOnly) {
				$fields[$field['label']] = self::getFieldKey($key);
			} else {
				$fields[$field['label']] = ['key' => self::getFieldKey($key), 'field_type' => $field['field_type'] ?? 'text'];
			}
		}

		// Handle file fields for non-input mode
		if (!$inputs) {
			$prefix = ($settings['customer_cutlist'] ?? false) ? '' : '_';
			$files = [
				['layout', 'pdf', $prefix . 'Cut list PDF'],
				['files', 'zip', '_Files'],
			];

			foreach ($files as [$type, $ext, $label]) {
				if ($keysOnly) {
					$fields[$label] = self::getFileKey($type, $ext);
				} else {
					$fields[$label] = ['key' => self::getFieldKey($key), 'type' => $field['type'] ?? 'text'];
				}
			}
		}

		return $fields;
	}

	private static function shouldIncludeField(bool $inputs, string $group, string $key, array $settings): bool
	{
		if ($inputs) {

			if ($key === self::PART_IMAGES) {
				return true;
			}


			return $group !== self::GROUP_FILES &&
				!($group === self::GROUP_MACHINING && !self::isMachiningEnabled($settings));
		}



		return $group !== self::GROUP_INPUT &&
			$key !== 'include_offcuts' &&
			!($group === self::GROUP_MACHINING && !self::isMachiningEnabled($settings));
	}

	public static function getItemData(array $itemData, array $cartItemData): array
	{
		$settings = \SmartCut\Settings\getProductSettings();
		$displayFields = [];

		foreach (self::$fields as $key => $field) {
			if (!self::shouldDisplayField($field, $key, $settings)) {
				continue;
			}

			$fullKey = $key === 'include_offcuts' ? $key : self::getFieldKey($key);
			if (!isset($cartItemData[$fullKey])) {
				continue;
			}

			$value = $cartItemData[$fullKey];

			$displayFields[] = [
				'key' => $field['label'],
				'value' => self::formatFieldValue($field, $value),
				'display' => false,
				'display_order' => $field['display_order'] ?? null
			];
		}

		usort($displayFields, function ($a, $b) {
			return $a['display_order'] <=> $b['display_order'];
		});

		return array_merge($itemData, $displayFields);
	}

	private static function shouldDisplayField(array $field, string $key, array $settings): bool
	{
		if ($key === 'layout_pdf') return $settings['customer_cutlist'] ?? false;

		$group = $field['group'] ?? '';

		if ($group === self::GROUP_INPUT) {
			return false;
		}

		if ($key === 'include_offcuts') {
			return false;
		}

		if ($group === self::GROUP_MACHINING && !self::isMachiningEnabled($settings)) {
			return false;
		}

		if ($key === 'layout_pdf' && ($settings['customer_cutlist'] ?? false)) {
			return false;
		}

		if (!isset($field['display_order'])) {
			return false;
		}

		if (!empty($field['private']) && !is_admin()) {
			return false;
		}

		return true;
	}

	private static function formatFieldValue(array $field, string $value)
	{
		$type = $field['type'] ?? '';
		$group = $field['group'] ?? '';

		if ($type === self::TYPE_PRICE) {
			return empty($value) || floatval($value) === 0 ?
				null :
				wc_price(floatval($value));
		}

		if ($type === self::TYPE_LINK || $group === self::GROUP_FILES || $group === self::PART_IMAGES) {
			if (strpos($value, ',') !== false) {
				$links = explode(',', $value);
				$output = array();
				foreach ($links as $link) {
					$output[] = sprintf(
						'<a href="%s" target="_blank">%s</a>',
						esc_url(trim($link)),
						'View'
					);
				}
				return implode(', ', $output);
			} else {
				return sprintf(
					'<a href="%s" target="_blank">%s</a>',
					esc_url($value),
					'View'
				);
			}
		}

		return \wc_clean($value);
	}

	public static function checkoutCreateOrderLineItem(WC_Order_Item_Product $item, string $cartItemKey, array $values, WC_Order $order): void
	{
		$settings = \SmartCut\Settings\getProductSettings($item->get_product_id());
		$metaData = [];

		if (!isset($values['smartcut_job_id'])) return;

		foreach (self::$fields as $key => $field) {
			$group = $field['group'] ?? '';
			$fullKey = self::getFieldKey($key);
			$isPrivate = isset($field['private']) && $field['private'] === true;

			$skipField =
				$group === self::GROUP_INPUT ||
				($group === self::GROUP_MACHINING && !self::isMachiningEnabled($settings));

			if ($skipField || !isset($values[$fullKey])) {
				continue;
			}

			$value = $values[$fullKey];
			$isFile = $group === self::GROUP_FILES;
			$isLink = ($field['type'] ?? '') === self::TYPE_LINK;
			$isPartImages = $group === self::PART_IMAGES;

			// Handle files and links
			if ($isFile || $isLink || $isPartImages) {
				// Keep the original URL display format
				if ($isPartImages && !empty($value)) {
					$imageUrls = explode(',', $value);
					$metaValue = '';
					foreach ($imageUrls as $url) {
						$metaValue .= sprintf('<a href="%s" target="_blank">View</a>, ', esc_url(trim($url)));
					}
					$metaValue = rtrim($metaValue, ', ');

					// Update attachment parent IDs
					$attachIdKey = $fullKey . '_attach_id';
					if (isset($values[$attachIdKey])) {
						$attachmentIds = is_array($values[$attachIdKey]) ? $values[$attachIdKey] : [$values[$attachIdKey]];
						foreach ($attachmentIds as $attachId) {
							wp_update_post([
								'ID' => $attachId,
								'post_parent' => $order->get_id()
							]);
						}
					}
				} else {
					$metaValue = sprintf('<a href="%s" target="_blank">Download</a>', esc_url($value));

					// Update attachment parent ID
					$attachIdKey = $fullKey . '_attach_id';
					if (isset($values[$attachIdKey])) {
						wp_update_post([
							'ID' => $values[$attachIdKey],
							'post_parent' => $order->get_id()
						]);
					}
				}
			} else {
				$metaValue = stripslashes($value);
			}

			$metaKey = $isFile ? self::getFileName($fullKey) : $field['label'];
			if ($isPrivate) $metaKey = '_' . $metaKey;

			$displayOrder = $field['display_order'] ?? 999;

			$metaData[] = [
				'key' => $metaKey,
				'value' => $metaValue,
				'order' => $displayOrder
			];
		}

		// Handle include_offcuts separately since it's a special case
		if (isset($values['include_offcuts'])) {
			$metaData[] = [
				'key' => __('Include offcuts', 'smartcut'),
				'value' => stripslashes($values['include_offcuts']),
				'order' => self::$fields['include_offcuts']['display_order'] ?? 999
			];
		}

		// Sort meta data by display order
		usort($metaData, function ($a, $b) {
			return $a['order'] <=> $b['order'];
		});

		// Add all meta data to the order line item
		foreach ($metaData as $meta) {
			$item->add_meta_data($meta['key'], $meta['value'], true);
		}
	}

	/**
	 * Fresh nonces for a page that may have come from a page cache.
	 *
	 * The add-to-cart nonce is rendered into the product page, and a page cache (LiteSpeed,
	 * WP Rocket, Cloudflare…) can serve that HTML for days — long after the nonce's 12–24 h
	 * life — so every add to cart failed "Security check failed" (thecncworkshop.co.uk,
	 * 2026-10-13: a page cached 6 days earlier). The widget calls this on load and puts the
	 * fresh values into the form. admin-ajax is never page-cached and authenticates the
	 * logged-in customer from their cookie, so the nonce matches what validateCart checks.
	 * The REST nonce (used for file uploads) goes stale the same way and is refreshed too.
	 */
	public static function freshNonces(): void
	{
		nocache_headers();
		wp_send_json_success([
			'cart' => wp_create_nonce(self::NONCE_ACTION),
			'rest' => wp_create_nonce('wp_rest'),
		]);
	}

	/**
	 * Add nonce field to the form
	 */
	public static function addUserFields(): void
	{

		global $product;
		if (!$product) return;
		$id = $product->get_id();
		if (!isCutlist($id)) return;

		// Add nonce field before other fields
		wp_nonce_field(self::NONCE_ACTION, self::NONCE_FIELD);

		// Original user fields code
		$options = \SmartCut\Settings\getGlobalSettings();

		if (isset($options['allow_offcuts']) && $options['allow_offcuts'] === '1') {
			\woocommerce_form_field('include_offcuts', [
				'type' => 'checkbox',
				'label' => __('Include offcuts', 'smartcut'),
				'required' => false,
			]);
		}
	}

	/**
	 * Handle file attachments for cart items with improved validation and error handling
	 *
	 * @param array $cartItemData Current cart item data
	 * @param string $jobId Job identifier
	 * @return array Updated cart item data
	 * @throws FileValidationException|FileDownloadException|FileUploadException
	 */
	private static function handleFileAttachments(array $cartItemData, string $jobId): array
	{
		// Validate job ID
		if (!preg_match('/^[a-zA-Z0-9-]+$/', $jobId)) {
			throw new FileValidationException("Invalid job ID format");
		}

		//Assemble the query to export-checkout/multiple
		$fileTypes = ['pdf', 'csv'];
		$fileOptions = ['layout', 'parts'];
		$settings = \SmartCut\Settings\getGlobalSettings();

		// dxf
		if (($settings['layout_dxf'] ?? false) === "1") {
			$fileTypes[] = 'dxf';
			$fileOptions[] = 'layout';
		}

		//ptx
		if (($settings['layout_ptx'] ?? false) === "1") {
			$fileTypes[] = 'ptx';
			$fileOptions[] = 'layout';
		}

		// Add machining files if required
		if (($cartItemData['smartcut_machining'] ?? '') === 'true') {
			array_push($fileTypes, 'pdf', 'dxf');
			array_push($fileOptions, 'machining', 'machining');
		}

		// Build query
		$queryParams = [
			'types' => $fileTypes,
			'options' => $fileOptions,
			'id' => $jobId
		];

		if (($settings['customer_cutlist'] ?? false) === "1") {
			// Remove PDF and layout from arrays
			$pdfIndex = array_search('pdf', $fileTypes);

			if ($pdfIndex !== false) {
				unset($fileTypes[$pdfIndex]);
				unset($fileOptions[$pdfIndex]);

				$fileTypes = array_values($fileTypes);
				$fileOptions = array_values($fileOptions);
			}

			$queryParams['types'] = $fileTypes;
			$queryParams['options'] = $fileOptions;
		}

		$response = self::remoteGetWithRetry(SMARTCUT_ENDPOINT . "export-checkout/multiple/?" . http_build_query($queryParams));

		$cartItemData = self::attachFileToCart(
			$jobId,
			wp_remote_retrieve_body($response),
			'files',
			$cartItemData
		);

		if (($settings['customer_cutlist'] ?? false) === "1") {
			// Handle separate layout PDF download
			$pdfQueryParams = [
				'type' => 'pdf',
				'option' => 'layout',
				'id' => $jobId
			];

			$pdfResponse = self::remoteGetWithRetry(SMARTCUT_ENDPOINT . "export-checkout/single/?" . http_build_query($pdfQueryParams));

			// Attach the PDF separately
			$cartItemData = self::attachFileToCart(
				$jobId,
				wp_remote_retrieve_body($pdfResponse),
				'layout',
				$cartItemData
			);
		}

		return $cartItemData;
	}

	/**
	 * Download files with retry logic
	 *
	 * @param string $url URL to download from
	 * @return array|WP_Error Response from wp_remote_get
	 * @throws FileDownloadException
	 */
	private static function remoteGetWithRetry(string $url)
	{
		$attempts = 0;
		$lastError = null;

		while ($attempts < self::MAX_RETRY_ATTEMPTS) {
			$response = wp_remote_get($url);

			if (is_wp_error($response)) {
				$lastError = $response->get_error_message();
				$attempts++;
				if ($attempts < self::MAX_RETRY_ATTEMPTS) {
					sleep(self::RETRY_DELAY);
				}
				continue;
			}

			$responseCode = wp_remote_retrieve_response_code($response);

			if ($responseCode === 200) {
				return $response;
			}

			$lastError = sprintf("HTTP %d: %s", $responseCode, wp_remote_retrieve_body($response));
			$attempts++;

			if ($attempts < self::MAX_RETRY_ATTEMPTS) {
				sleep(self::RETRY_DELAY);
			}
		}

		throw new FileDownloadException(sprintf(
			"Failed to download cut list files after %d attempts. Last error: %s",
			self::MAX_RETRY_ATTEMPTS,
			$lastError ?? 'Unknown error'
		));
	}

	private static function attachBlobToCart(string $base64_data, array $cartItemData): array
	{
		if (empty($base64_data)) {
			return $cartItemData;
		}

		$pdfContent = base64_decode($base64_data);
		$fileName = 'order-summary-' . uniqid() . '.pdf';
		$upload = wp_upload_bits($fileName, null, $pdfContent);

		if (!$upload || !empty($upload['error'])) {
			throw new \Exception(
				'Failed to upload order summary PDF: ' . ($upload['error'] ?? 'Unknown error')
			);
		}

		// Create attachment post
		$attachment = array(
			'post_mime_type' => 'application/pdf',
			'post_title' => preg_replace('/\.[^.]+$/', '', $fileName),
			'post_content' => '',
			'post_status' => 'private'
		);

		// Insert the attachment
		$attach_id = wp_insert_attachment($attachment, $upload['file']);

		if (is_wp_error($attach_id)) {
			throw new \Exception("Failed to create attachment: " . $attach_id->get_error_message());
		}

		// Generate attachment metadata
		require_once(ABSPATH . 'wp-admin/includes/image.php');
		$attach_data = wp_generate_attachment_metadata($attach_id, $upload['file']);
		wp_update_attachment_metadata($attach_id, $attach_data);

		$cartItemData['smartcut_order_summary'] = $upload['url'];
		$cartItemData['smartcut_order_summary_attach_id'] = $attach_id;

		return $cartItemData;
	}

	public static function isCartItemCutToSize(array $cartItem): bool
	{
		return isset($cartItem['smartcut_job_id']) && !empty($cartItem['smartcut_job_id']);
	}

	public static function disableCartQuantity(string $productQuantity, string $cartItemKey, array $cartItem): string
	{

		if (\is_cart() && self::isCartItemCutToSize($cartItem)) {
			return sprintf('%2$s <input type="hidden" name="cart[%1$s][qty]" value="%2$s" />', $cartItemKey, $cartItem['quantity']);
		}

		return $productQuantity;
	}

	/**
	 * Common cleanup method that deletes attachments
	 */
	private static function cleanupAttachments(array $attachmentIds): array
	{
		$deletedCount = 0;
		$deletedFiles = [];

		foreach ($attachmentIds as $attachId) {
			$file = get_attached_file($attachId);
			if ($file) {
				$deletedFiles[] = basename($file);
			}

			if (wp_delete_attachment($attachId, true)) {
				$deletedCount++;
			}
		}

		return [
			'count' => $deletedCount,
			'files' => $deletedFiles
		];
	}

	/**
	 * Modified cleanupCartItemFiles method to include order summary cleanup
	 */
	public static function cleanupCartItemFiles(array $removedItem): void
	{
		if (empty($removedItem)) return;

		try {
			// Clear the transient if it exists
			if (!empty($removedItem['smartcut_job_id'])) {
				delete_transient('smartcut_job_' . md5($removedItem['smartcut_job_id']));
			}

			$attachmentIds = [];

			// Collect attachment IDs from file fields
			foreach (self::$fields as $fieldKey => $field) {
				if (
					isset($field['group']) &&
					($field['group'] === self::GROUP_FILES ||
						$field['group'] === self::PART_IMAGES)
				) {
					$cartKey = self::getFieldKey($fieldKey);
					$attachIdKey = $cartKey . '_attach_id';

					if (!empty($removedItem[$attachIdKey])) {
						// Handle both single IDs and arrays
						$ids = is_array($removedItem[$attachIdKey])
							? $removedItem[$attachIdKey]
							: [$removedItem[$attachIdKey]];
						$attachmentIds = array_merge($attachmentIds, $ids);
					}
				}
			}

			// Add order summary attachment ID if it exists
			if (!empty($removedItem['smartcut_order_summary_attach_id'])) {
				$orderSummaryId = $removedItem['smartcut_order_summary_attach_id'];
				$attachmentIds[] = is_array($orderSummaryId) ? $orderSummaryId[0] : $orderSummaryId;
			}

			// Add API result attachment ID if it exists
			if (!empty($removedItem['smartcut_api_result_attach_id'])) {
				$apiResultId = $removedItem['smartcut_api_result_attach_id'];
				$attachmentIds[] = is_array($apiResultId) ? $apiResultId[0] : $apiResultId;
			}

			// Clean up any found attachments
			if (!empty($attachmentIds)) {
				$result = self::cleanupAttachments($attachmentIds);
				if ($result['count'] > 0) {
					error_log(sprintf(
						'SmartCut: Cleaned up %d cart files: %s',
						$result['count'],
						implode(', ', $result['files'])
					));
				}
			}
		} catch (\Exception $e) {
			error_log('Failed to cleanup cart item files: ' . $e->getMessage());
			throw new \WP_Error(
				'smartcut_cart_file_deletion_failed',
				sprintf('Could not delete cart files: %s', $e->getMessage())
			);
		}
	}

	/**
	 * Modified cleanupOrderFiles method to include order summary cleanup
	 */
	public static function cleanupOrderFiles(int $orderId): void
	{
		$order = wc_get_order($orderId);
		if (!$order) {
			return;
		}

		try {
			$attachmentIds = [];

			// Get all attachments that have this order as their parent
			$orderAttachments = get_posts([
				'post_type' => 'attachment',
				'posts_per_page' => -1,
				'post_parent' => $orderId,
				'fields' => 'ids'
			]);

			if (!empty($orderAttachments)) {
				$attachmentIds = array_merge($attachmentIds, $orderAttachments);
			}

			// Check order items for any attachment IDs stored in meta
			foreach ($order->get_items() as $item) {
				// Check for order summary attachment ID
				$orderSummaryId = $item->get_meta('smartcut_order_summary_attach_id');
				if (!empty($orderSummaryId)) {
					$attachmentIds[] = is_array($orderSummaryId) ? $orderSummaryId[0] : $orderSummaryId;
				}

				// Check for API result attachment ID
				$apiResultId = $item->get_meta('smartcut_api_result_attach_id');
				if (!empty($apiResultId)) {
					$attachmentIds[] = is_array($apiResultId) ? $apiResultId[0] : $apiResultId;
				}

				// Check other file fields
				foreach (self::$fields as $fieldKey => $field) {
					if (
						isset($field['group']) &&
						($field['group'] === self::GROUP_FILES ||
							$field['group'] === self::PART_IMAGES)
					) {
						$attachIdKey = self::getFieldKey($fieldKey) . '_attach_id';
						$storedIds = $item->get_meta($attachIdKey);

						if (!empty($storedIds)) {
							// Handle both single IDs and arrays
							$ids = is_array($storedIds) ? $storedIds : [$storedIds];
							$attachmentIds = array_merge($attachmentIds, $ids);
						}
					}
				}
			}

			// Remove duplicates
			$attachmentIds = array_unique($attachmentIds);

			// Clean up any found attachments
			if (!empty($attachmentIds)) {
				$result = self::cleanupAttachments($attachmentIds);
				if ($result['count'] > 0) {
					error_log(sprintf(
						'SmartCut: Cleaned up %d files for order #%d: %s',
						$result['count'],
						$orderId,
						implode(', ', $result['files'])
					));
				}
			}
		} catch (\Exception $e) {
			error_log(sprintf(
				'Failed to cleanup files for order #%d: %s',
				$orderId,
				$e->getMessage()
			));
			throw new \WP_Error(
				'smartcut_order_file_deletion_failed',
				sprintf('Could not delete order files: %s', $e->getMessage())
			);
		}
	}

	public static function clearCart(): void
	{
		if (!isset($_GET['cc'])) return;

		if (function_exists('WC')) {
			$cart = WC()->cart;
			if ($cart) {
				$cart->empty_cart();
			}
		}

		wp_redirect(remove_query_arg('cc'));
		exit;
	}

	/**
	 * Enforce minimum order price (pre-tax subtotal)
	 */
	public static function notifyMinimumOrderPrice(): void
	{
		$settings = \SmartCut\Settings\getGlobalSettings();
		$minPrice = floatval($settings['minimum_order_price'] ?? 0.0);

		if ($minPrice <= 0) return;

		$subtotal = WC()->cart->get_subtotal();

		if ($subtotal < $minPrice) {
			wc_add_notice(
				sprintf(
					__('A minimum order of %s is required. Your current order total is %s.', 'smartcut'),
					wc_price($minPrice),
					wc_price($subtotal)
				),
				'notice'
			);
		}
	}

	public static function checkMinimumOrderPrice(): void
	{
		$settings = \SmartCut\Settings\getGlobalSettings();
		$minPrice = floatval($settings['minimum_order_price'] ?? 0.0);

		if ($minPrice <= 0) return;

		$subtotal = WC()->cart->get_subtotal();

		if ($subtotal < $minPrice) {
			wc_add_notice(
				sprintf(
					__('A minimum order of %s is required. Your current order total is %s.', 'smartcut'),
					wc_price($minPrice),
					wc_price($subtotal)
				),
				'error'
			);
		}
	}
}

// Main WooCommerce hooks
add_filter('woocommerce_add_to_cart_validation', [CartManager::class, 'validateCart'], 10, 4);
add_filter('woocommerce_add_cart_item_data', [CartManager::class, 'addCartItemData'], 10, 2);
add_action('woocommerce_before_calculate_totals', [CartManager::class, 'setCartPrice'], 10, 1);
add_filter('woocommerce_get_item_data', [CartManager::class, 'getItemData'], 10, 2);
add_filter('woocommerce_cart_item_quantity', [CartManager::class, 'disableCartQuantity'], 10, 3);

add_action('woocommerce_checkout_create_order_line_item', [CartManager::class, 'checkoutCreateOrderLineItem'], 10, 4);
add_action('woocommerce_before_add_to_cart_button', [CartManager::class, 'addUserFields']);
add_action('woocommerce_before_add_to_cart_button', [CartManager::class, 'addHiddenFields']);
add_action('wp_ajax_smartcut_fresh_nonces', [CartManager::class, 'freshNonces']);
add_action('wp_ajax_nopriv_smartcut_fresh_nonces', [CartManager::class, 'freshNonces']);
add_action('woocommerce_check_cart_items', [CartManager::class, 'notifyMinimumOrderPrice']);
add_action('woocommerce_checkout_process', [CartManager::class, 'checkMinimumOrderPrice']);

// Handle order deletion
add_action('before_delete_post', function (int $postId): void {
	// Verify this is actually a shop order
	if (get_post_type($postId) !== 'shop_order') {
		return;
	}

	// Ensure we're in admin context
	if (!is_admin()) {
		return;
	}

	// Verify user has permission to delete orders
	if (!current_user_can('delete_shop_orders')) {
		return;
	}

	// Get the order object to verify it exists and is valid
	$order = wc_get_order($postId);
	if (!$order || !($order instanceof WC_Order)) {
		return;
	}

	// Verify nonce if available
	if (
		isset($_REQUEST['_wpnonce']) &&
		!wp_verify_nonce($_REQUEST['_wpnonce'], 'delete-post_' . $postId)
	) {
		return;
	}
	try {
		CartManager::cleanupOrderFiles($postId);
	} catch (\Exception $e) {
		error_log('Failed to cleanup order item files: ' . $e->getMessage());
		// Optionally notify admin or handle error
	}
}, 1, 1);


// Handle individual cart item removal
add_action('woocommerce_cart_item_removed', function (string $cartItemKey, WC_Cart $cart): void {
	// Prevent execution during checkout process
	if (
		is_checkout() ||
		(wp_doing_ajax() && isset($_POST['wc-ajax']) && $_POST['wc-ajax'] === 'checkout') ||
		defined('DOING_WCAPI') ||
		did_action('woocommerce_checkout_order_processed')
	) {
		return;
	}

	// Verify we're not in admin context
	if (is_admin() && !wp_doing_ajax()) {
		return;
	}

	// Ensure we have valid cart contents
	$removedItem = $cart->removed_cart_contents[$cartItemKey] ?? null;
	if (!$removedItem || empty($removedItem)) {
		return;
	}

	// Verify nonce if available
	if (
		wp_doing_ajax() &&
		(!isset($_REQUEST['_wpnonce']) || !wp_verify_nonce($_REQUEST['_wpnonce'], 'woocommerce-cart'))
	) {
		return;
	}

	try {
		CartManager::cleanupCartItemFiles($removedItem);
	} catch (\Exception $e) {
		error_log('Failed to cleanup cart item files: ' . $e->getMessage());
	}
}, 10, 2);

// Handle full cart emptied
add_action('woocommerce_before_cart_emptied', function ($clearPersistentCart = true): void {
	// WooCommerce empties the session cart with $clearPersistentCart = false on logout and
	// when a session is invalidated (wc_empty_cart()). The persistent cart in user meta is
	// kept and restored on the next login, so the files must survive.
	if (!$clearPersistentCart) {
		return;
	}

	// Prevent execution during checkout process
	if (
		is_checkout() ||
		(wp_doing_ajax() && isset($_POST['wc-ajax']) && $_POST['wc-ajax'] === 'checkout') ||
		defined('DOING_WCAPI') ||
		did_action('woocommerce_checkout_order_processed')
	) {
		return;
	}

	// Verify we're not in admin context
	if (is_admin() && !wp_doing_ajax()) {
		return;
	}

	// Get cart instance safely
	$cart = WC()->cart;
	if (!$cart || !($cart instanceof WC_Cart)) {
		return;
	}

	// Verify nonce if available
	if (
		wp_doing_ajax() &&
		(!isset($_REQUEST['_wpnonce']) || !wp_verify_nonce($_REQUEST['_wpnonce'], 'woocommerce-cart'))
	) {
		return;
	}

	try {
		$cartItems = $cart->get_cart();
		if (!empty($cartItems)) {
			foreach ($cartItems as $cartKey => $cartItem) {
				if (!empty($cartItem)) {
					CartManager::cleanupCartItemFiles($cartItem);
				}
			}
		}
	} catch (\Exception $e) {
		error_log('Failed to cleanup cart files: ' . $e->getMessage());
	}
}, 10, 1);
